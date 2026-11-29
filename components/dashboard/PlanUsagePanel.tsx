import clsx from 'clsx';
import BuyCreditsButton from '@/components/dashboard/BuyCreditsButton';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/skeleton';

interface UsageItem {
  current: number;
  limit: number;
  bonus?: number;
}

interface PlanUsagePanelProps {
  usage: Record<string, UsageItem>;
  plan: 'starter' | 'pro';
  className?: string;
  layout?: 'full' | 'sidebar';
}

const USAGE_ROWS = [{ key: 'research_credits' }, { key: 'bonus_credits' }] as const;

const usageGridClass = (layout: 'full' | 'sidebar') =>
  layout === 'sidebar'
    ? 'grid grid-cols-1 gap-3'
    : 'grid grid-cols-1 sm:grid-cols-2 gap-4';

export function PlanUsagePanelSkeleton({ layout = 'full', className }: { layout?: 'full' | 'sidebar'; className?: string }) {
  return (
    <div data-tour="plan-usage" className={clsx('self-start w-full', className)} aria-hidden>
      <Card className="p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="space-y-2">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-5 w-20" />
          </div>
          <Skeleton className="h-8 w-20 rounded-lg" />
        </div>
        <div className={usageGridClass(layout)}>
          {USAGE_ROWS.map(({ key }) => (
            <div key={key} className="min-w-0">
              <div className="mb-1 flex items-baseline justify-between gap-1">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-3 w-12" />
              </div>
              <Skeleton className="h-1.5 w-full rounded-full" />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default function PlanUsagePanel({ usage, plan, className, layout = 'full' }: PlanUsagePanelProps) {
  const credits = usage.research_credits;
  const isUnlimited = !credits || credits.limit === -1;
  const used = credits?.current ?? 0;
  const included = credits?.limit ?? 0;
  const bonus = credits?.bonus ?? 0;
  const pct = isUnlimited || included === 0 ? 0 : Math.min((used / included) * 100, 100);
  const monthlyLeft = Math.max(0, included - used);
  const isOut = !isUnlimited && monthlyLeft === 0 && bonus === 0;
  const isLow = !isUnlimited && !isOut && monthlyLeft + bonus <= 3;

  return (
    <div data-tour="plan-usage" className={clsx('self-start w-full', className)}>
      <Card className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <p className="text-label">Research credits</p>
            <p className="text-caption text-muted-foreground mt-0.5">
              1 credit = 1 owner lookup or 1 CMA report{plan === 'pro' ? '' : ' · resets on the 1st'}
            </p>
          </div>
          {!isUnlimited && <BuyCreditsButton variant={isOut || isLow ? 'primary' : 'outline'} />}
        </div>

        {isUnlimited ? (
          <p className="text-sm text-muted-foreground">Unlimited research on this account.</p>
        ) : (
          <div className={usageGridClass(layout)}>
            <div className="min-w-0">
              <div className="flex items-baseline justify-between gap-1 mb-1">
                <span className="text-caption text-muted-foreground">This month</span>
                <span
                  className={`text-caption tabular-nums ${
                    pct >= 100 ? 'text-red-600 font-medium' : pct >= 80 ? 'text-amber-600 font-medium' : 'text-muted-foreground'
                  }`}
                >
                  {used}/{included} used
                </span>
              </div>
              <div className="h-1 bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    pct >= 100 ? 'bg-red-500' : pct >= 80 ? 'bg-amber-500' : 'bg-brand-400'
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
            <div className="min-w-0">
              <div className="flex items-baseline justify-between gap-1 mb-1">
                <span className="text-caption text-muted-foreground">Extra credits (never expire)</span>
                <span className="text-caption tabular-nums text-muted-foreground">{bonus}</span>
              </div>
              <p className="text-caption text-muted-foreground/80">
                Used after your monthly credits run out.
              </p>
            </div>
          </div>
        )}

        {isOut && (
          <p className="mt-4 text-sm text-red-600">
            You&apos;re out of credits. Buy more to keep researching, or wait until the 1st.
          </p>
        )}
      </Card>
    </div>
  );
}
