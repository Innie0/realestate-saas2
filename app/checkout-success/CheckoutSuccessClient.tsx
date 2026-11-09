'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import AuthPageShell from '@/components/branding/AuthPageShell';
import AuthFormCard from '@/components/branding/AuthFormCard';
import { trackMetaEventBeforeLeaving } from '@/lib/meta-pixel';

export default function CheckoutSuccessClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [message, setMessage] = useState('Setting up your account…');
  // Set when the trial was turned away because the card is prepaid
  const [prepaidMessage, setPrepaidMessage] = useState('');

  useEffect(() => {
    document.title = 'Welcome - Oikaro';
  }, []);

  useEffect(() => {
    if (!sessionId) {
      router.replace('/pricing');
      return;
    }

    let cancelled = false;

    async function verify() {
      try {
        const res = await fetch('/api/stripe/verify-checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ sessionId }),
        });

        const data = await res.json().catch(() => ({}));

        if (cancelled) return;

        if (res.status === 401) {
          router.replace(`/auth/login?redirect=${encodeURIComponent(`/checkout-success?session_id=${sessionId}`)}`);
          return;
        }

        if (data.code === 'prepaid_trial') {
          setPrepaidMessage(data.error);
          return;
        }

        if (!res.ok && res.status !== 500) {
          router.replace('/pricing');
          return;
        }

        if (!res.ok) {
          setMessage('Taking you to your dashboard…');
        }

        // Report the new plan once per checkout (a refresh of this page shouldn't count twice).
        // A free trial is reported as StartTrial, so Meta doesn't count it as money earned yet.
        const sub = res.ok ? data.subscription : null;
        const reportedKey = `oikaro_meta_subscribe_${sessionId}`;
        let alreadyReported = false;
        try {
          alreadyReported = localStorage.getItem(reportedKey) === '1';
        } catch {
          // Storage blocked — report anyway
        }
        if (sub && typeof sub.value === 'number' && !alreadyReported) {
          try {
            localStorage.setItem(reportedKey, '1');
          } catch {
            // ignore
          }
          const params = { value: sub.value, currency: sub.currency || 'USD' };
          await trackMetaEventBeforeLeaving(
            sub.trial ? 'StartTrial' : 'Subscribe',
            sub.trial ? { ...params, predicted_ltv: sub.value } : params,
          );
          if (cancelled) return;
        }

        router.replace('/dashboard?welcome=true');
      } catch {
        if (!cancelled) {
          setMessage('Taking you to your dashboard…');
          router.replace('/dashboard?welcome=true');
        }
      }
    }

    verify();

    return () => {
      cancelled = true;
    };
  }, [sessionId, router]);

  if (prepaidMessage) {
    return (
      <AuthPageShell>
        <div className="mt-8">
          <AuthFormCard>
            <div className="px-2 py-4 text-center">
              <p className="text-lg font-semibold text-mkt-foreground">Please use a different card</p>
              <p className="mt-2 text-sm text-mkt-secondary">{prepaidMessage}</p>
              <p className="mt-2 text-sm text-mkt-secondary">You haven&apos;t been charged, and your card has been removed.</p>
              <a
                href="/pricing#plans"
                className="mt-6 inline-flex w-full items-center justify-center rounded-mkt-button bg-[#0668E1] py-3 text-sm font-medium text-white transition-colors hover:bg-[#0558c0]"
              >
                Try a different card
              </a>
              <p className="mt-4 text-xs text-mkt-secondary">
                Questions? Email{' '}
                <a href="mailto:support@oikaro.com" className="font-medium text-mkt-foreground hover:opacity-70">
                  support@oikaro.com
                </a>
              </p>
            </div>
          </AuthFormCard>
        </div>
      </AuthPageShell>
    );
  }

  return (
    <AuthPageShell>
      <div className="mt-8">
        <AuthFormCard>
          <div className="px-2 py-4 text-center">
            <Loader2 className="mx-auto h-10 w-10 animate-spin text-[#0668E1]" aria-hidden />
            <p className="mt-5 text-lg font-semibold text-mkt-foreground">Payment successful</p>
            <p className="mt-2 text-sm text-mkt-secondary">{message}</p>
          </div>
        </AuthFormCard>
      </div>
    </AuthPageShell>
  );
}
