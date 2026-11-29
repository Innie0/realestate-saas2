'use client';

import { BarChart3, MapPin, Search } from 'lucide-react';
import { DemoToolbar } from '@/components/home/LandingDemoToolbar';

/** Made-up comps for the illustration only. */
const COMPS = [
  { address: '718 Oak St', price: '$618K', sqft: '1,820', distance: '0.1 mi', sold: 'Sold 3 wk ago' },
  { address: '805 Elm Ave', price: '$634K', sqft: '1,905', distance: '0.3 mi', sold: 'Sold 1 mo ago' },
  { address: '611 Birch Ln', price: '$602K', sqft: '1,760', distance: '0.4 mi', sold: 'Sold 2 mo ago' },
];

/** Illustrated card for the "Price it with comps" How To step — built from real UI pieces. */
export function LandingCmaDemo() {
  return (
    <div className="relative w-full">
      <div className="relative flex min-h-[420px] flex-col overflow-hidden rounded-[16px] border border-[#0668E1]/10 bg-gradient-to-br from-white via-[#F6FAFF] to-[#E8F1FE] p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#0668E1]/10 blur-3xl" />

        <div className="relative z-[1] flex flex-1 flex-col">
          <DemoToolbar light label="CMA" icons={[Search, MapPin, BarChart3]} />

          <div className="mt-1 flex-1 rounded-xl border border-dashed border-[#0668E1]/20 p-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-[#5B6472]">742 Oak Street · 3 bd · 2 ba · 1,850 sqft</p>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-[#6B6D76]">
                  Suggested list price
                </p>
                <p className="mt-1 text-3xl font-bold text-[#0668E1]">$610K – $640K</p>
              </div>
              <span className="rounded-full bg-[#0668E1]/[0.07] px-3 py-1.5 text-xs text-[#111111]">
                <span className="font-semibold">High</span> <span className="text-[#6B6D76]">confidence</span>
              </span>
            </div>

            <div className="mt-5 space-y-2">
              {COMPS.map((comp) => (
                <div
                  key={comp.address}
                  className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-lg border border-[#0668E1]/10 bg-white px-4 py-2.5 text-xs shadow-sm"
                >
                  <span className="font-semibold text-[#111111]">{comp.address}</span>
                  <span className="text-[#6B6D76]">{comp.sqft} sqft · {comp.distance}</span>
                  <span className="text-[#6B6D76]">{comp.sold}</span>
                  <span className="font-semibold text-[#0668E1]">{comp.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingCmaDemo;
