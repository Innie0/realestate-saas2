/**
 * Single source of truth for plan pricing display and Stripe price IDs.
 * Create matching recurring prices in Stripe Dashboard, then set env vars.
 */

export type PlanSlug = 'starter' | 'pro';
export type BillingInterval = 'monthly' | 'annual';

// Relaunch: one paid plan ("starter" internally, shown as the Oikaro plan). No hard-coded
// fallbacks: old price IDs pointed at the retired $49/$99 plans.
export const STARTER_MONTHLY_PRICE_ID =
  process.env.NEXT_PUBLIC_STRIPE_STARTER_PRICE_ID || '';
/** Pro is no longer sold; kept so comp accounts and old records still resolve. */
export const PRO_MONTHLY_PRICE_ID =
  process.env.NEXT_PUBLIC_STRIPE_PRO_PRICE_ID || '';
/** One-time price for a pack of extra research credits. */
export const CREDIT_PACK_PRICE_ID =
  process.env.NEXT_PUBLIC_STRIPE_CREDIT_PACK_PRICE_ID || '';
export const STARTER_ANNUAL_PRICE_ID =
  process.env.NEXT_PUBLIC_STRIPE_STARTER_ANNUAL_PRICE_ID || '';
export const PRO_ANNUAL_PRICE_ID =
  process.env.NEXT_PUBLIC_STRIPE_PRO_ANNUAL_PRICE_ID || '';

export const PLAN_PRICES = {
  starter: { monthly: 29, annual: 290 },
  pro: { monthly: 99, annual: 990 },
} as const;

/** Research credits: 1 credit = 1 owner lookup (with phone + email) or 1 CMA report. */
export const MONTHLY_RESEARCH_CREDITS = 15;
/** No free trial: plans are charged up front with a money-back guarantee. */
export const MONEY_BACK_DAYS = 7;
export const MONEY_BACK_CHECKOUT_NOTE =
  `7-day money-back guarantee: email support@oikaro.com within ${MONEY_BACK_DAYS} days of your first payment for a full refund. Your plan renews each billing period (monthly or yearly) until you cancel.`;
export const CREDIT_PACK_SIZE = 10;
export const CREDIT_PACK_PRICE = 10;

export const PLAN_DISPLAY_NAME = 'Oikaro';
export const STARTER_PLAN_DESCRIPTION =
  'Owner phone numbers, emails and comps for any address in one search';
export const PRO_PLAN_DESCRIPTION = 'Unlimited research (internal accounts only)';

export const STARTER_FEATURES = [
  '7-day money-back guarantee',
  `${MONTHLY_RESEARCH_CREDITS} research credits per month`,
  'Owner name, phone numbers & emails for any address',
  'Property details, tax and sale history',
  'CMA with comps, map and PDF report',
  `Extra credits: ${CREDIT_PACK_SIZE} for $${CREDIT_PACK_PRICE}, never expire`,
  'Cancel anytime',
] as const;

export type PricingFeatureGroup = {
  title: string;
  items: readonly string[];
};

/** Compact grouped bullets for pricing cards */
export const STARTER_FEATURE_GROUPS: PricingFeatureGroup[] = [
  {
    title: 'Every month',
    items: [
      `${MONTHLY_RESEARCH_CREDITS} research credits`,
      '1 credit = 1 owner lookup or 1 CMA report',
      `Need more? ${CREDIT_PACK_SIZE} credits for $${CREDIT_PACK_PRICE}`,
    ],
  },
  {
    title: 'Owner lookup',
    items: [
      'Owner name from county records',
      'Phone numbers & email addresses',
      'Property details, tax & sale history',
    ],
  },
  {
    title: 'CMA',
    items: [
      'Comparable sales with map',
      'Suggested price range',
      'Client-ready PDF report',
    ],
  },
];

export const PRO_PLAN_INTRO = 'Everything in Starter, plus:';

/** Short highlights for Pro pricing cards */
export const PRO_CARD_HIGHLIGHTS = [
  'Unlimited projects, research, CMA, AI messages, clients & transactions',
  'Open House QR Sign-In',
  'Self-Booking Link for Showings',
  'Priority Support',
] as const;

/** Features only on Pro — shown after PRO_PLAN_INTRO on pricing cards. */
export const PRO_EXCLUSIVE_FEATURES = [
  'Unlimited Listing Projects, Property Research, CMA, AI Messages, Clients & Transactions',
  'Open House QR Sign-In',
  'Self-Booking Link for Showings',
  'Priority Support',
] as const;

/** @deprecated Use PRO_PLAN_INTRO + PRO_EXCLUSIVE_FEATURES for Pro plan cards */
export const PRO_FEATURES = [
  '7-day money-back guarantee',
  PRO_PLAN_INTRO,
  ...PRO_EXCLUSIVE_FEATURES,
] as const;

/** Short comparison rows for upgrade page — numeric limits + Pro-only features. */
export const PLAN_COMPARISON_ROWS = [
  { label: 'Listing Projects', starter: '20 / mo', pro: 'Unlimited' },
  { label: 'Property Research', starter: '20 / mo', pro: 'Unlimited' },
  { label: 'CMA / Market Analysis', starter: '5 / mo', pro: 'Unlimited' },
  { label: 'AI Messages', starter: '75 / mo', pro: 'Unlimited' },
  { label: 'Clients', starter: '50 total', pro: 'Unlimited' },
  { label: 'Transactions', starter: '20 / mo', pro: 'Unlimited' },
  { label: 'Calendar & Tasks', starter: true, pro: true },
  { label: 'Lead Capture Form', starter: true, pro: true },
  { label: 'Leads Inbox', starter: true, pro: true },
  { label: 'Open House Sign-In', starter: false, pro: true },
  { label: 'Public Agent Profile', starter: true, pro: true },
  { label: 'Self-Booking Link for Showings', starter: false, pro: true },
  { label: 'Priority Support', starter: false, pro: true },
] as const;

export function getPricingFootnote(): string {
  return `Billed monthly or yearly · ${MONEY_BACK_DAYS}-day money-back guarantee · Cancel anytime`;
}

export const ALL_STARTER_PRICE_IDS = [
  STARTER_MONTHLY_PRICE_ID,
  STARTER_ANNUAL_PRICE_ID,
  'starter',
].filter(Boolean);

export const ALL_PRO_PRICE_IDS = [
  PRO_MONTHLY_PRICE_ID,
  PRO_ANNUAL_PRICE_ID,
  'pro',
].filter(Boolean);

export function formatPlanPrice(amount: number): string {
  return `$${amount}`;
}

export function getStripePriceId(plan: PlanSlug, interval: BillingInterval): string {
  if (plan === 'starter') {
    return interval === 'annual' && STARTER_ANNUAL_PRICE_ID
      ? STARTER_ANNUAL_PRICE_ID
      : STARTER_MONTHLY_PRICE_ID;
  }
  return interval === 'annual' && PRO_ANNUAL_PRICE_ID
    ? PRO_ANNUAL_PRICE_ID
    : PRO_MONTHLY_PRICE_ID;
}

export function isAnnualBillingAvailable(plan: PlanSlug): boolean {
  return plan === 'starter' ? !!STARTER_ANNUAL_PRICE_ID : !!PRO_ANNUAL_PRICE_ID;
}

export function isAnyAnnualBillingAvailable(): boolean {
  return !!STARTER_ANNUAL_PRICE_ID || !!PRO_ANNUAL_PRICE_ID;
}

/** All configured Stripe price IDs accepted at checkout. */
export function getValidCheckoutPriceIds(): string[] {
  // The single Oikaro plan, billed monthly or yearly. Pro stays out of checkout.
  return [STARTER_MONTHLY_PRICE_ID, STARTER_ANNUAL_PRICE_ID].filter(Boolean);
}

export function isCreditPackPriceId(priceId: string | null | undefined): boolean {
  return !!priceId && !!CREDIT_PACK_PRICE_ID && priceId === CREDIT_PACK_PRICE_ID;
}

export function isValidCheckoutPriceId(priceId: string | null | undefined): boolean {
  if (!priceId) return false;
  return getValidCheckoutPriceIds().includes(priceId);
}

export function isStarterPriceId(priceId: string | null | undefined): boolean {
  if (!priceId) return false;
  return ALL_STARTER_PRICE_IDS.includes(priceId);
}

export function isProPriceId(priceId: string | null | undefined): boolean {
  if (!priceId) return false;
  return ALL_PRO_PRICE_IDS.includes(priceId);
}

/** Pro price that matches the customer's current Starter billing interval. */
export function getUpgradeProPriceId(currentPlanPriceId: string | null | undefined): string {
  if (
    currentPlanPriceId === STARTER_ANNUAL_PRICE_ID &&
    PRO_ANNUAL_PRICE_ID
  ) {
    return PRO_ANNUAL_PRICE_ID;
  }
  return PRO_MONTHLY_PRICE_ID;
}

export function getPlanDisplayPrice(plan: PlanSlug, interval: BillingInterval): string {
  const amount = PLAN_PRICES[plan][interval];
  return formatPlanPrice(amount);
}

/**
 * What the yearly plan works out to per month, rounded up to the dollar so we
 * never show less than the agent actually pays ($490/yr → $41/mo).
 */
export function getMonthlyEquivalent(plan: PlanSlug, interval: BillingInterval): number {
  return interval === 'annual' ? Math.ceil(PLAN_PRICES[plan].annual / 12) : PLAN_PRICES[plan].monthly;
}

export function getPlanPeriodLabel(interval: BillingInterval): string {
  return interval === 'annual' ? 'per year' : 'per month';
}

export function getAnnualSavings(plan: PlanSlug): number {
  const monthlyTotal = PLAN_PRICES[plan].monthly * 12;
  return monthlyTotal - PLAN_PRICES[plan].annual;
}

/** Marketing copy for the single plan (used by FAQ / structured data). */
export function getStarterProComparisonAnswer(): string {
  return `Oikaro is ${formatPlanPrice(PLAN_PRICES.starter.monthly)}/month and includes ${MONTHLY_RESEARCH_CREDITS} research credits every month. One credit runs one owner lookup (owner name, phone numbers and emails) or one CMA report. Need more? Add ${CREDIT_PACK_SIZE} credits for $${CREDIT_PACK_PRICE}; extra credits never expire. If it's not for you, ask for a full refund within ${MONEY_BACK_DAYS} days of your first payment.`;
}
