// @ts-nocheck
// Stripe Webhook Handler — uses service role so RLS does not block subscription updates.

import { NextRequest, NextResponse } from 'next/server';
import type Stripe from 'stripe';
import { stripe } from '@/lib/stripe-server';
import { createAdminClient } from '@/lib/supabase-admin';
import { subscriptionFieldsFromStripe } from '@/lib/stripe-billing-sync';
import { cancelTrialIfPrepaid, NO_PLAN_FIELDS, wasRejectedForPrepaid } from '@/lib/stripe-prepaid-trial';
import { sendTrialEndingReminder } from '@/lib/trial-reminder-email';

async function findUserByCustomerId(supabase: ReturnType<typeof createAdminClient>, customerId: string) {
  const { data: user } = await supabase
    .from('users')
    .select('id')
    .eq('stripe_customer_id', customerId)
    .single();
  return user;
}

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get('stripe-signature');

  if (!signature) {
    return NextResponse.json({ error: 'Missing stripe-signature header' }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!,
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Invalid signature';
    console.error('Webhook signature verification failed:', message);
    return NextResponse.json({ error: `Webhook Error: ${message}` }, { status: 400 });
  }

  const supabase = createAdminClient();

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.user_id;

        if (!userId) {
          console.error('No user_id in session metadata');
          break;
        }

        // Extra research credits (one-time payment): add them once, never touch plan status.
        if (session.mode === 'payment' && session.metadata?.kind === 'credit_pack') {
          if (session.payment_status !== 'paid') break;
          const credits = Number(session.metadata.credits) || 0;
          if (credits <= 0) break;
          const { error: purchaseError } = await supabase
            .from('credit_purchases')
            .insert({ stripe_session_id: session.id, user_id: userId, credits });
          if (purchaseError) {
            // Duplicate delivery of the same checkout: credits were already added.
            if (purchaseError.code !== '23505') {
              console.error('[Webhook] credit purchase record failed:', purchaseError.message);
              throw new Error('Could not record credit purchase');
            }
            break;
          }
          const { error: creditError } = await supabase.rpc('add_bonus_credits', {
            p_user_id: userId,
            p_credits: credits,
          });
          if (creditError) {
            console.error('[Webhook] add_bonus_credits failed:', creditError.message);
            // Let Stripe retry: remove the purchase row so the retry isn't skipped as a duplicate.
            await supabase.from('credit_purchases').delete().eq('stripe_session_id', session.id);
            throw new Error('Could not add credits');
          }
          break;
        }

        const updateData: Record<string, unknown> = {
          stripe_customer_id: session.customer,
        };

        if (session.mode === 'subscription' && session.subscription) {
          // Prepaid card on a free trial: trial cancelled, user goes back to no plan
          if (await cancelTrialIfPrepaid(session.subscription as string)) {
            const { error } = await supabase
              .from('users')
              .update({ stripe_customer_id: session.customer, ...NO_PLAN_FIELDS })
              .eq('id', userId);
            if (error) console.error('[Webhook] prepaid trial reset failed:', error.message);
            break;
          }
          const subscription = await stripe.subscriptions.retrieve(session.subscription as string);
          Object.assign(updateData, subscriptionFieldsFromStripe(subscription));
        }

        const { error } = await supabase.from('users').update(updateData).eq('id', userId);
        if (error) console.error('[Webhook] checkout.session.completed update failed:', error.message);
        break;
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription;
        const user = await findUserByCustomerId(supabase, subscription.customer as string);
        if (!user) break;

        // A late 'trialing' update must not revive a trial already cancelled for a prepaid card
        if (subscription.status === 'trialing') {
          const latest = await stripe.subscriptions.retrieve(subscription.id);
          if (wasRejectedForPrepaid(latest)) break;
        }

        const { error } = await supabase
          .from('users')
          .update(subscriptionFieldsFromStripe(subscription))
          .eq('id', user.id);
        if (error) console.error('[Webhook] subscription.updated update failed:', error.message);
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;
        const user = await findUserByCustomerId(supabase, subscription.customer as string);
        if (!user) break;

        // Trial turned away for a prepaid card: they never had a plan, so they can try another card
        if (wasRejectedForPrepaid(subscription)) {
          const { error } = await supabase.from('users').update(NO_PLAN_FIELDS).eq('id', user.id);
          if (error) console.error('[Webhook] prepaid trial reset failed:', error.message);
          break;
        }

        const { error } = await supabase
          .from('users')
          .update({
            subscription_status: 'canceled',
            stripe_subscription_id: null,
            subscription_plan: null,
            subscription_current_period_end: null,
            subscription_cancel_at_period_end: false,
          })
          .eq('id', user.id);
        if (error) console.error('[Webhook] subscription.deleted update failed:', error.message);
        break;
      }

      case 'invoice.payment_succeeded': {
        const invoice = event.data.object as Stripe.Invoice;
        // Newer Stripe event versions moved the subscription id under invoice.parent
        const rawInvoice = invoice as unknown as {
          subscription?: string | { id: string } | null;
          parent?: { subscription_details?: { subscription?: string | { id: string } | null } | null } | null;
        };
        const subRef = rawInvoice.subscription ?? rawInvoice.parent?.subscription_details?.subscription ?? null;
        const subscriptionId = typeof subRef === 'string' ? subRef : subRef?.id;
        if (!subscriptionId || !invoice.customer) break;

        const user = await findUserByCustomerId(supabase, invoice.customer as string);
        if (!user) break;

        const subscription = await stripe.subscriptions.retrieve(subscriptionId);
        const { error } = await supabase
          .from('users')
          .update(subscriptionFieldsFromStripe(subscription))
          .eq('id', user.id);
        if (error) console.error('[Webhook] invoice.payment_succeeded update failed:', error.message);
        break;
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice;
        if (!invoice.customer) break;

        const user = await findUserByCustomerId(supabase, invoice.customer as string);
        if (!user) break;

        const { error } = await supabase
          .from('users')
          .update({ subscription_status: 'past_due' })
          .eq('id', user.id);
        if (error) console.error('[Webhook] invoice.payment_failed update failed:', error.message);
        break;
      }

      // ~3 days before a free trial ends: email the agent the date and amount
      case 'customer.subscription.trial_will_end': {
        try {
          await sendTrialEndingReminder(event.data.object as Stripe.Subscription);
        } catch (err) {
          console.error('[Webhook] trial reminder failed:', err instanceof Error ? err.message : err);
        }
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Webhook handler error';
    console.error('Error handling webhook event:', message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
