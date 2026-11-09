/**
 * Free trials need a real debit or credit card: prepaid cards usually can't
 * cover the first charge when the trial ends. Stripe Checkout creates the trial
 * itself, so right after checkout we look at the saved card and, if it's
 * prepaid, cancel the trial at once (nothing is ever charged) and remove the card.
 *
 * Only trials are touched. Link and other non-card methods don't report funding, so they pass.
 */

import type Stripe from 'stripe';
import { stripe } from '@/lib/stripe-server';

export const PREPAID_TRIAL_MESSAGE =
  "Free trials require a debit or credit card. Prepaid cards can't be used for trials.";

/** Stored on the cancelled subscription, so a repeat check (webhook + success page) knows why. */
const CANCEL_COMMENT = 'prepaid_card_trial';

/** What the user's row goes back to: as if they never started a plan, so they can try another card. */
export const NO_PLAN_FIELDS = {
  subscription_status: 'free',
  stripe_subscription_id: null,
  subscription_plan: null,
  subscription_current_period_end: null,
  subscription_cancel_at_period_end: false,
} as const;

export function wasRejectedForPrepaid(subscription: Stripe.Subscription): boolean {
  return subscription.status === 'canceled' && subscription.cancellation_details?.comment === CANCEL_COMMENT;
}

/** Returns true when the trial was (or already had been) cancelled for a prepaid card. */
export async function cancelTrialIfPrepaid(subscriptionOrId: Stripe.Subscription | string): Promise<boolean> {
  const id = typeof subscriptionOrId === 'string' ? subscriptionOrId : subscriptionOrId.id;
  const subscription = await stripe.subscriptions.retrieve(id, { expand: ['default_payment_method'] });

  if (wasRejectedForPrepaid(subscription)) return true;
  if (subscription.status !== 'trialing') return false;

  const pm = subscription.default_payment_method as Stripe.PaymentMethod | null;
  if (!pm || typeof pm === 'string' || pm.type !== 'card' || pm.card?.funding !== 'prepaid') return false;

  try {
    await stripe.subscriptions.cancel(id, {
      invoice_now: false,
      prorate: false,
      cancellation_details: { comment: CANCEL_COMMENT },
    });
  } catch (err) {
    // The webhook and the success page can race; fine if the other one already cancelled it
    const now = await stripe.subscriptions.retrieve(id);
    if (!wasRejectedForPrepaid(now)) throw err;
  }

  try {
    await stripe.paymentMethods.detach(pm.id);
  } catch {
    // Already removed
  }

  return true;
}
