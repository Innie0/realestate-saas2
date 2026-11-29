'use client';

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import DashboardPage from '@/components/layout/DashboardPage';
import { Card } from '@/components/ui/Card';
import { PropertyResearchPageLoading } from '@/components/dashboard/page-loading';
import PropertyResearchAddressBar from '@/components/property-research/PropertyResearchAddressBar';
import { OwnerContactPanel, type LookupResponse } from '@/components/property-research/OwnerContactPanel';
import { SITE_NAME } from '@/lib/site-config';
import { appendPropertyResearchHistory } from '@/lib/property-research-history';
import {
  formatAddressLabel,
  parsePropertyAddressFromSearchParams,
  propertyResearchLandingHref,
} from '@/lib/property-research-routes';
import { normalizeAddressKey } from '@/lib/property-research-cache';
import { getLocalResearchCache, lookupLocalCacheKey } from '@/lib/research-local-cache';

function SubjectPropertyContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const fields = useMemo(
    () => parsePropertyAddressFromSearchParams(searchParams),
    [searchParams],
  );

  const [lookupTrigger, setLookupTrigger] = useState(0);
  const [lookupData, setLookupData] = useState<LookupResponse | null>(null);
  const [, setLookupLoading] = useState(false);
  const autoRan = useRef(false);

  useEffect(() => {
    if (!fields) {
      router.replace(propertyResearchLandingHref());
      return;
    }

    document.title = `Owner & details - ${SITE_NAME}`;

    const addressKey = normalizeAddressKey(fields);
    const cachedLookup = getLocalResearchCache<LookupResponse>(lookupLocalCacheKey(addressKey));
    setLookupData(cachedLookup?.found ? cachedLookup : null);

    if (searchParams.get('auto') === '1' && !autoRan.current) {
      autoRan.current = true;
      setLookupTrigger((n) => n + 1);
    }
  }, [fields, router, searchParams]);

  // Never bypass the cache automatically: opening an address (new search or a recent
  // search) reuses saved results for 7 days. Only the "Refresh live data" button spends a credit again.
  const forceLookupRefresh = false;

  const addressLabel = fields ? formatAddressLabel(fields) : '';

  const saveToHistory = useCallback(() => {
    if (!fields) return;
    appendPropertyResearchHistory(fields);
  }, [fields]);

  const handleLookupComplete = useCallback(
    (data: LookupResponse | null) => {
      setLookupData(data);
      if (data?.found) saveToHistory();
    },
    [saveToHistory],
  );

  if (!fields) {
    return null;
  }

  return (
    <DashboardPage
      title="Owner & details"
      subtitle="Property details and owner contact records"
      size="full"
    >
      <div className="space-y-4">
        <PropertyResearchAddressBar
          fields={fields}
          label={addressLabel}
        />

        {/* One view: owner & contact (it already shows listing status, value and last sale). */}
        <Card className="overflow-hidden p-0">
          <div className="p-5 sm:p-[22px]">
            <OwnerContactPanel
              street={fields.street}
              city={fields.city}
              state={fields.state}
              zip={fields.zip}
              lookupTrigger={lookupTrigger}
              forceRefreshOnTrigger={forceLookupRefresh}
              initialData={lookupData}
              onComplete={handleLookupComplete}
              onLoadingChange={setLookupLoading}
            />
          </div>
        </Card>
      </div>
    </DashboardPage>
  );
}

export default function SubjectPropertyPage() {
  return (
    <Suspense fallback={<PropertyResearchPageLoading />}>
      <SubjectPropertyContent />
    </Suspense>
  );
}
