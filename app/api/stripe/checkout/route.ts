// @ts-nocheck
// Stripe Checkout API Route
// Creates a checkout session for subscription or one-time payment

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase-server';
import { stripe } from '@/lib/stripe-server';
import { createAdminClient } from '@/lib/supabase-admin';
import { CREDIT_PACK_SIZE, isCreditPackPriceId, isValidCheckoutPriceId } from '@/lib/pricing';

/**
 * POST /api/stripe/checkout
 * Create a Stripe checkout session
 */
export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    
    // Check authentication
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    console.log('[Stripe Checkout] Auth check:', { 
      hasUser: !!user, 
      userId: user?.id, 
      authError: authError?.message 
    });
    
    if (authError || !user) {
      console.error('[Stripe Checkout] Unauthorized:', authError?.message);
      return NextResponse.json(
        { error: 'You must be logged in to subscribe. Please sign in and try again.' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { priceId } = body;
    // Mode comes from the price, never from the browser.
    const isCreditPack = isCreditPackPriceId(priceId);
    const mode = isCreditPack ? 'payment' : 'subscription';

    if (!priceId) {
      return NextResponse.json(
        { error: 'Price ID is required' },
        { status: 400 }
      );
    }

    if (!isCreditPack && !isValidCheckoutPriceId(priceId)) {
      return NextResponse.json(
        { error: 'Invalid plan selected. Please refresh the pricing page and try again.' },
        { status: 400 }
      );
    }

    // Get or create Stripe customer
    let customerId: string | undefined;
    
    // Check if user already has a Stripe customer ID
    const { data: userData } = await supabase
      .from('users')
      .select('stripe_customer_id, stripe_subscription_id, subscription_status')
      .eq('id', user.id)
      .single();

    const hasExistingSubscription =
      !!userData?.stripe_subscription_id &&
      (userData.subscription_status === 'active' ||
        userData.subscription_status === 'trialing');

    // Payment failed on their current plan: fixing the card restores it; a new checkout would double-bill
    if (mode === 'subscription' && userData?.subscription_status === 'past_due') {
      return NextResponse.json(
        { error: 'Your last payment didn\'t go through. Update your card to keep your plan.', redirect: '/billing-issue' },
        { status: 409 },
      );
    }

    if (isCreditPack && !hasExistingSubscription) {
      return NextResponse.json(
        { error: 'Start your Oikaro plan before buying extra credits.' },
        { status: 400 },
      );
    }

    if (mode === 'subscription' && hasExistingSubscription) {
      return NextResponse.json(
        {
          error:
            'You already have a subscription. Use the upgrade page to switch plans.',
        },
        { status: 400 },
      );
    }

    if (userData?.stripe_customer_id) {
      customerId = userData.stripe_customer_id;
    } else {
      // Create new Stripe customer
      const customer = await stripe.customers.create({
        email: user.email,
        metadata: {
          supabase_user_id: user.id,
        },
      });
      
      customerId = customer.id;
      
      // Save customer ID to database (billing columns are service-role only)
      await createAdminClient()
        .from('users')
        .update({ stripe_customer_id: customerId })
        .eq('id', user.id);
    }

    // Create checkout session configuration
    const sessionConfig: any = {
      customer: customerId,
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: mode, // 'subscription' or 'payment'
      success_url: isCreditPack
        ? `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/account?credits=purchased`
        : `${process.env.NEXT_PUBLIC_APP_URL}/checkout-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: isCreditPack
        ? `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/account`
        : `${process.env.NEXT_PUBLIC_APP_URL}/pricing?canceled=true`,
      metadata: isCreditPack
        ? { user_id: user.id, kind: 'credit_pack', credits: String(CREDIT_PACK_SIZE) }
        : { user_id: user.id },
      allow_promotion_codes: true,
      billing_address_collection: 'auto',
    };

    // 7-day trial for new subscriptions only
    if (mode === 'subscription' && !hasExistingSubscription) {
      sessionConfig.subscription_data = {
        trial_period_days: 7,
        trial_settings: {
          end_behavior: {
            missing_payment_method: 'cancel',
          },
        },
      };
      // Collect payment method upfront but don't charge until trial ends
      sessionConfig.payment_method_collection = 'always';
    }

    // Create checkout session
    const session = await stripe.checkout.sessions.create(sessionConfig);

    return NextResponse.json({ 
      success: true,
      sessionId: session.id,
      url: session.url,
    });
  } catch (error: any) {
    console.error('Stripe checkout error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
