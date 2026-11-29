'use client';

import {
  Bed,
  Bath,
  Ruler,
  Home,
  MapPin,
  DollarSign,
  TrendingUp,
  Calendar,
  User,
} from 'lucide-react';
import type { CmaSubjectProfile } from '@/lib/subject-profile';
import type { SubjectProperty } from '@/lib/cma';

function fmt(n: number | null | undefined, prefix = '') {
  if (n === null || n === undefined) return '—';
  return `${prefix}${n.toLocaleString()}`;
}

function fmtDate(iso: string | null | undefined) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return iso;
  }
}

export interface CmaPropertyDashboardProps {
  address: string;
  subject: SubjectProperty;
  subjectProfile: CmaSubjectProfile | null | undefined;
  suggestedPrice: number | null;
  priceLow: number | null;
  priceHigh: number | null;
  avmValue: number | null;
  rentMonthly: number | null;
  activeListPrice: number | null;
  compCount: number;
  /** Hide suggested price when shown in a sticky results header */
  showSuggestedPrice?: boolean;
}

export default function CmaPropertyDashboard({
  address,
  subject,
  subjectProfile,
  suggestedPrice,
  priceLow,
  priceHigh,
  avmValue,
  rentMonthly,
  activeListPrice,
  compCount,
  showSuggestedPrice = true,
}: CmaPropertyDashboardProps) {
  return (
    <div className="overflow-hidden rounded-[12px] border border-border bg-[var(--surface)] p-4 md:p-5">
      <div className="flex flex-col gap-4">
        {showSuggestedPrice && suggestedPrice ? (
          <div className="rounded-[10px] border border-border bg-muted/40 px-3 py-2.5">
            <p className="text-[10px] font-mono uppercase tracking-[0.06em] text-muted-foreground">
              Suggested list
            </p>
            <p className="text-[22px] font-bold text-foreground">{fmt(suggestedPrice, '$')}</p>
            {priceLow && priceHigh && (
              <p className="text-[11.5px] text-muted-foreground">
                {fmt(priceLow, '$')} – {fmt(priceHigh, '$')} · {compCount} comp
                {compCount !== 1 ? 's' : ''}
              </p>
            )}
          </div>
        ) : null}

        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
            Property dashboard
          </p>
          <h3 className="mt-1 text-[15px] font-semibold leading-snug text-foreground">{address}</h3>
          {subjectProfile?.ownerName && (
            <p className="mt-1 flex items-center gap-1.5 text-[12.5px] text-muted-foreground">
              <User className="h-3.5 w-3.5" />
              {subjectProfile.ownerName}
            </p>
          )}
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[12.5px] text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Bed className="h-3.5 w-3.5 text-muted-foreground" />
              {subject.bedrooms ?? '—'} bd
            </span>
            <span className="inline-flex items-center gap-1">
              <Bath className="h-3.5 w-3.5 text-muted-foreground" />
              {subject.bathrooms ?? '—'} ba
            </span>
            <span className="inline-flex items-center gap-1">
              <Ruler className="h-3.5 w-3.5 text-muted-foreground" />
              {subject.squareFootage
                ? `${subject.squareFootage.toLocaleString()} sqft`
                : '— sqft'}
            </span>
            {(subject.yearBuilt ?? subjectProfile?.yearBuilt) && (
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                Built {subject.yearBuilt ?? subjectProfile?.yearBuilt}
              </span>
            )}
          </div>
          {(subjectProfile?.county || subjectProfile?.zoning) && (
            <p className="mt-2 flex items-start gap-1.5 text-[11.5px] text-muted-foreground">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              {[subjectProfile.county, subjectProfile.zoning && `Zoning ${subjectProfile.zoning}`]
                .filter(Boolean)
                .join(' · ')}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {activeListPrice ? (
            <StatPill icon={TrendingUp} label="Listed" value={fmt(activeListPrice, '$')} />
          ) : null}
          {avmValue ? (
            <StatPill icon={DollarSign} label="AVM" value={fmt(avmValue, '$')} />
          ) : null}
          {rentMonthly ? (
            <StatPill icon={Home} label="Rent est." value={`${fmt(rentMonthly, '$')}/mo`} />
          ) : null}
          {subjectProfile?.assessedValue ? (
            <StatPill
              icon={DollarSign}
              label="Assessed"
              value={fmt(subjectProfile.assessedValue, '$')}
            />
          ) : null}
          {subjectProfile?.lastSalePrice ? (
            <StatPill
              icon={TrendingUp}
              label={`Sold ${fmtDate(subjectProfile.lastSaleDate)}`}
              value={fmt(subjectProfile.lastSalePrice, '$')}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}

function StatPill({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Home;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[10px] border border-border bg-muted/40 px-2.5 py-2">
      <p className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
        <Icon className="h-3 w-3" />
        {label}
      </p>
      <p className="mt-0.5 text-[13px] font-semibold text-foreground">{value}</p>
    </div>
  );
}
