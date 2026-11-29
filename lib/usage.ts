import { SupabaseClient } from '@supabase/supabase-js';
import { getPaidPlanName, hasAppAccess, isAdminEmail, isFreePro, PRO_PRICE_ID, STARTER_PRICE_ID } from '@/lib/subscription';
import { MONTHLY_RESEARCH_CREDITS, TRIAL_RESEARCH_CREDITS } from '@/lib/pricing';
import { createAdminClient } from '@/lib/supabase-admin';

/**
 * Usage counters are written with the service role only. Users can read their own rows,
 * but not change them, so nobody can reset their own count from the browser
 * (see relaunch-credits.sql). Server-only module.
 */
function usageWriter(): SupabaseClient {
  return createAdminClient() as unknown as SupabaseClient;
}

/**
 * Research credits: owner lookups (property data + skip trace) and CMA reports draw from one
 * shared monthly pool. Each paid API call costs real money, so every plan is capped.
 * When the monthly pool runs out, purchased bonus credits (credit_balances) are used; they
 * never expire. See relaunch-credits.sql.
 */
const POOLED_FEATURES = ['property_lookups', 'market_analyses'] as const;
export const RESEARCH_CREDITS_KEY = 'research_credits';

function isPooledFeature(feature: string): boolean {
  return (POOLED_FEATURES as readonly string[]).includes(feature);
}

function currentMonthPeriod(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

/** Monthly included credits; trials get fewer so free trials can't run up API bills. */
function includedCredits(plan: PlanName, subscriptionStatus?: string | null): number {
  if (plan === 'pro') return Infinity;
  return subscriptionStatus === 'trialing' ? TRIAL_RESEARCH_CREDITS : MONTHLY_RESEARCH_CREDITS;
}

async function getBonusCredits(supabase: SupabaseClient, userId: string): Promise<number> {
  const { data } = await supabase
    .from('credit_balances')
    .select('bonus_credits')
    .eq('user_id', userId)
    .maybeSingle();
  return data?.bonus_credits ?? 0;
}

async function getMonthlyCreditsUsed(supabase: SupabaseClient, userId: string): Promise<{ id: string | null; used: number }> {
  const { data } = await supabase
    .from('usage_tracking')
    .select('id, usage_count')
    .eq('user_id', userId)
    .eq('feature', RESEARCH_CREDITS_KEY)
    .eq('period', currentMonthPeriod())
    .maybeSingle();
  return { id: data?.id ?? null, used: data?.usage_count ?? 0 };
}

export interface ResearchCredits {
  /** Credits used from this month's included pool */
  used: number;
  /** Included credits this month (-1 = unlimited) */
  included: number;
  /** Purchased credits left (never expire) */
  bonus: number;
  /** Total credits still available (-1 = unlimited) */
  remaining: number;
}

export async function getResearchCredits(
  supabase: SupabaseClient,
  userId: string,
  plan: PlanName | null,
  subscriptionStatus?: string | null,
): Promise<ResearchCredits> {
  if (!plan) return { used: 0, included: 0, bonus: 0, remaining: 0 };
  const included = includedCredits(plan, subscriptionStatus);
  if (included === Infinity) return { used: 0, included: -1, bonus: 0, remaining: -1 };
  const [{ used }, bonus] = await Promise.all([
    getMonthlyCreditsUsed(supabase, userId),
    getBonusCredits(supabase, userId),
  ]);
  return { used, included, bonus, remaining: Math.max(0, included - used) + bonus };
}

type Feature = 'projects' | 'property_lookups' | 'ai_messages' | 'clients' | 'transactions' | 'calendar_events' | 'market_analyses';
export type PlanName = 'starter' | 'pro';

interface PlanLimits {
  projects: number;
  property_lookups: number;
  ai_messages: number;
  clients: number;
  transactions: number;
  calendar_events: number;
  market_analyses: number;
}

const STARTER_LIMITS: PlanLimits = {
  projects: 20,
  property_lookups: 20,
  ai_messages: 75,
  clients: 50,
  transactions: 20,
  calendar_events: Infinity,
  market_analyses: 5,
};

const PRO_LIMITS: PlanLimits = {
  projects: Infinity,
  property_lookups: Infinity,
  ai_messages: Infinity,
  clients: Infinity,
  transactions: Infinity,
  calendar_events: Infinity,
  market_analyses: Infinity,
};

const MONTHLY_FEATURES: Feature[] = ['projects', 'property_lookups', 'ai_messages', 'market_analyses', 'transactions'];
const TOTAL_FEATURES: Feature[] = ['clients', 'calendar_events'];

export function getPlanName(
  subscriptionPlan: string | null,
  subscriptionStatus?: string | null,
  email?: string | null
): PlanName | null {
  // Free Pro accounts get unlimited Pro limits
  if (email && isFreePro(email)) return 'pro';
  // Admin comp account — always Starter limits unless on free Pro list
  if (email && isAdminEmail(email)) return 'starter';
  if (!hasAppAccess(subscriptionStatus)) {
    return null;
  }
  return getPaidPlanName(subscriptionPlan) ?? 'starter';
}

function getLimits(plan: PlanName): PlanLimits {
  return plan === 'pro' ? PRO_LIMITS : STARTER_LIMITS;
}

function getPeriod(feature: Feature): string {
  if (TOTAL_FEATURES.includes(feature)) return 'total';
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

export async function checkUsageLimit(
  supabase: SupabaseClient,
  userId: string,
  feature: Feature
): Promise<{ allowed: boolean; current: number; limit: number; plan: PlanName | null }> {
  const { data: userData } = await supabase
    .from('users')
    .select('subscription_plan, subscription_status, email')
    .eq('id', userId)
    .single();

  const plan = getPlanName(userData?.subscription_plan, userData?.subscription_status, userData?.email);

  if (!plan) {
    return { allowed: false, current: 0, limit: 0, plan: null };
  }

  if (isPooledFeature(feature)) {
    const credits = await getResearchCredits(supabase, userId, plan, userData?.subscription_status);
    if (credits.remaining === -1) return { allowed: true, current: 0, limit: -1, plan };
    return {
      allowed: credits.remaining > 0,
      current: credits.used,
      limit: credits.included + credits.bonus,
      plan,
    };
  }

  const limits = getLimits(plan);
  const limit = limits[feature];

  if (limit === Infinity) return { allowed: true, current: 0, limit: -1, plan };

  const period = getPeriod(feature);

  const { data: usage } = await supabase
    .from('usage_tracking')
    .select('usage_count')
    .eq('user_id', userId)
    .eq('feature', feature)
    .eq('period', period)
    .single();

  const current = usage?.usage_count || 0;
  return { allowed: current < limit, current, limit, plan };
}

export async function incrementUsage(
  supabase: SupabaseClient,
  userId: string,
  feature: Feature
): Promise<void> {
  const { data: userData } = await supabase
    .from('users')
    .select('subscription_plan, subscription_status, email')
    .eq('id', userId)
    .single();

  const plan = getPlanName(userData?.subscription_plan, userData?.subscription_status, userData?.email);
  if (!plan) return;

  if (isPooledFeature(feature)) {
    await spendResearchCredit(supabase, userId, plan, userData?.subscription_status);
    // Fall through: the per-feature counter below is kept for stats only.
  }

  const period = getPeriod(feature);

  const { data: existing } = await supabase
    .from('usage_tracking')
    .select('id, usage_count')
    .eq('user_id', userId)
    .eq('feature', feature)
    .eq('period', period)
    .single();

  if (existing) {
    await usageWriter()
      .from('usage_tracking')
      .update({ usage_count: existing.usage_count + 1 })
      .eq('id', existing.id);
  } else {
    await usageWriter().from('usage_tracking').insert({
      user_id: userId,
      feature,
      period,
      usage_count: 1,
    });
  }
}

/** Spend one credit: this month's included pool first, then purchased bonus credits. */
async function spendResearchCredit(
  supabase: SupabaseClient,
  userId: string,
  plan: PlanName,
  subscriptionStatus?: string | null,
): Promise<void> {
  const included = includedCredits(plan, subscriptionStatus);
  if (included === Infinity) return;

  const { id, used } = await getMonthlyCreditsUsed(supabase, userId);
  if (used < included) {
    if (id) {
      await usageWriter().from('usage_tracking').update({ usage_count: used + 1 }).eq('id', id);
    } else {
      await usageWriter().from('usage_tracking').insert({
        user_id: userId,
        feature: RESEARCH_CREDITS_KEY,
        period: currentMonthPeriod(),
        usage_count: 1,
      });
    }
    return;
  }

  // Monthly pool used up: take one purchased credit.
  const { error } = await usageWriter().rpc('consume_bonus_credit', { p_user_id: userId });
  if (error) console.error('[usage] consume_bonus_credit failed:', error.message);
}

export async function getAllUsage(
  supabase: SupabaseClient,
  userId: string
): Promise<Record<Feature | typeof RESEARCH_CREDITS_KEY, { current: number; limit: number; bonus?: number }>> {
  const { data: userData } = await supabase
    .from('users')
    .select('subscription_plan, subscription_status, email')
    .eq('id', userId)
    .single();

  const plan = getPlanName(userData?.subscription_plan, userData?.subscription_status, userData?.email);
  const limits = getLimits(plan ?? 'starter');

  const currentMonth = (() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  })();

  const { data: usageRows } = await supabase
    .from('usage_tracking')
    .select('feature, period, usage_count')
    .eq('user_id', userId)
    .in('period', [currentMonth, 'total']);

  const features: Feature[] = [...MONTHLY_FEATURES, ...TOTAL_FEATURES];
  const result = {} as Record<Feature | typeof RESEARCH_CREDITS_KEY, { current: number; limit: number; bonus?: number }>;

  for (const feature of features) {
    const period = getPeriod(feature);
    const row = usageRows?.find((r) => r.feature === feature && r.period === period);
    const limit = limits[feature];
    result[feature] = {
      current: row?.usage_count || 0,
      limit: limit === Infinity ? -1 : limit,
    };
  }

  const credits = await getResearchCredits(supabase, userId, plan, userData?.subscription_status);
  result[RESEARCH_CREDITS_KEY] = {
    current: credits.used,
    limit: credits.included === -1 ? -1 : credits.included,
    bonus: credits.bonus,
  };

  return result;
}

export function usageLimitError(
  feature: string,
  current: number,
  limit: number,
  plan: PlanName | null = 'starter'
) {
  const featureNames: Record<string, string> = {
    projects: 'projects',
    property_lookups: 'property lookups',
    ai_messages: 'AI messages',
    clients: 'clients',
    transactions: 'transactions',
    calendar_events: 'calendar events',
    market_analyses: 'market analyses',
  };
  const name = featureNames[feature] || feature;

  if (!plan) {
    return 'A subscription is required to use this feature. Choose a plan to continue.';
  }
  if (isPooledFeature(feature)) {
    return "You're out of research credits for this month. Buy 10 more credits from Plan & Credits, or wait for your credits to reset next month.";
  }
  if (plan === 'starter') {
    return `You've reached your Starter plan limit of ${limit} ${name}. Upgrade to Pro for unlimited access.`;
  }
  return `You've reached your limit of ${limit} ${name}.`;
}

export { STARTER_PRICE_ID, PRO_PRICE_ID };

/**
 * Daily safety caps on AI features, on every plan. They sit far above normal
 * use and exist to stop a runaway bill, not to meter the feature.
 */
export const DAILY_AI_CAPS = {
  /** Ad copy generation and ad optimization */
  ai_ads: 40,
  /** Listing description, headline, refine, and photo analysis calls (one "Generate" uses about 6) */
  ai_listing: 180,
} as const;

export type DailyAiBucket = keyof typeof DAILY_AI_CAPS;

export const DAILY_AI_CAP_MESSAGE =
  'You’ve reached today’s limit for this AI feature. It resets tomorrow.';

/**
 * Count one use against today's cap. Returns false (and counts nothing) once
 * the cap is reached.
 */
export async function consumeDailyAiAllowance(
  supabase: SupabaseClient,
  userId: string,
  bucket: DailyAiBucket,
): Promise<boolean> {
  const period = `day:${new Date().toISOString().slice(0, 10)}`;

  const { data: existing } = await supabase
    .from('usage_tracking')
    .select('id, usage_count')
    .eq('user_id', userId)
    .eq('feature', bucket)
    .eq('period', period)
    .maybeSingle();

  if ((existing?.usage_count ?? 0) >= DAILY_AI_CAPS[bucket]) return false;

  if (existing) {
    await usageWriter()
      .from('usage_tracking')
      .update({ usage_count: existing.usage_count + 1 })
      .eq('id', existing.id);
  } else {
    await usageWriter()
      .from('usage_tracking')
      .insert({ user_id: userId, feature: bucket, period, usage_count: 1 });
  }
  return true;
}
