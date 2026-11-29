import type { Metadata } from 'next';
import { SITE_NAME_ALT } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Pricing',
  description: `${SITE_NAME_ALT} pricing — one $29/month plan: owner phone numbers, emails and CMAs for any address. 7-day money-back guarantee.`,
  alternates: {
    canonical: '/pricing',
  },
  openGraph: {
    title: `Pricing | ${SITE_NAME_ALT}`,
    description:
      'One $29/month plan with 15 research credits. Owner contact info and CMAs for any address. 7-day money-back guarantee.',
    url: '/pricing',
  },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
