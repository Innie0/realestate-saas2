'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import { CREDIT_PACK_PRICE, CREDIT_PACK_PRICE_ID, CREDIT_PACK_SIZE } from '@/lib/pricing';

interface BuyCreditsButtonProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'outline';
}

/** One-time Stripe checkout for a pack of extra research credits. */
export default function BuyCreditsButton({ className, size = 'sm', variant = 'outline' }: BuyCreditsButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!CREDIT_PACK_PRICE_ID) return null;

  const handleClick = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId: CREDIT_PACK_PRICE_ID }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        setError(data.error || 'Could not start checkout. Please try again.');
        setLoading(false);
        return;
      }
      window.location.href = data.url;
    } catch {
      setError('Could not start checkout. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className={className}>
      <Button variant={variant} size={size} onClick={handleClick} disabled={loading}>
        {loading ? 'Opening checkout…' : `Buy ${CREDIT_PACK_SIZE} credits · $${CREDIT_PACK_PRICE}`}
      </Button>
      {error && <p className="mt-1.5 text-caption text-red-600">{error}</p>}
    </div>
  );
}
