'use client';

import Link from 'next/link';
import { DraggableCardRow } from '@/components/home/DraggableCardRow';
import { LandingCmaDemo } from '@/components/home/LandingCmaDemo';
import { LandingReportDemo } from '@/components/home/LandingReportDemo';
import { LandingResearchDemo } from '@/components/home/LandingResearchDemo';

/** Each step's outer card shell is a solid brand-blue fill, with a distinct
 *  shade per card — header blue, then two progressively darker blues — so
 *  the three cards read as distinct steps rather than repeats of the same
 *  card. The illustrated panel inside each card keeps its own light surface
 *  regardless of the shell's color. */
const CARD_ACCENT = {
  blue: {
    bg: 'bg-[#0668E1]',
    number: 'text-white/40',
    body: 'text-white/75',
  },
  steel: {
    bg: 'bg-[#0B3D7A]',
    number: 'text-white/35',
    body: 'text-white/70',
  },
  navy: {
    bg: 'bg-[#062B5C]',
    number: 'text-white/35',
    body: 'text-white/70',
  },
} as const;

const STEPS = [
  {
    n: '01',
    title: 'Type any address',
    body: 'Oikaro pulls the owner from county records, then finds their phone numbers and email. No exporting lists from RPR, no second skip tracing tool.',
    Demo: LandingResearchDemo,
    accent: 'blue',
  },
  {
    n: '02',
    title: 'Price it with comps',
    body: 'Run a CMA on the same address: recent comparable sales on a map, a suggested price range, and how confident the numbers are.',
    Demo: LandingCmaDemo,
    accent: 'steel',
  },
  {
    n: '03',
    title: 'Call with something to say',
    body: "Reach the owner directly, and send a clean PDF report with the comps. You're the agent who already did the homework.",
    Demo: LandingReportDemo,
    accent: 'navy',
  },
] as const;

function HowToPanel({ step }: { step: (typeof STEPS)[number] }) {
  const Demo = step.Demo;
  const accent = CARD_ACCENT[step.accent];

  return (
    <div
      data-howto-card
      className={`box-border flex w-[880px] max-w-[calc(100vw-3rem)] flex-none flex-col overflow-hidden rounded-[24px] p-8 shadow-[0_20px_60px_-30px_rgba(2,38,84,0.35)] sm:max-w-none sm:p-10 ${accent.bg}`}
    >
      <div className="flex items-start gap-5">
        <span
          className={`flex-none font-mkt-mono text-[28px] font-semibold leading-none tracking-[-0.03em] sm:text-[34px] ${accent.number}`}
        >
          ({step.n})
        </span>
        <div className="flex-1">
          <h3 className="font-display text-[30px] font-extrabold leading-[1.05] tracking-[-0.04em] text-white sm:text-[38px]">
            {step.title}
          </h3>
          <p className={`mt-3 max-w-[46ch] text-[16px] leading-[1.6] sm:text-[17px] ${accent.body}`}>
            {step.body}
          </p>
        </div>
      </div>

      <div className="mt-8 flex-1">
        <Demo />
      </div>
    </div>
  );
}

export default function LandingHowTo() {
  return (
    <section className="relative bg-white pt-16 text-[#111111] sm:pt-20 lg:pt-28">
      <div className="mx-auto max-w-[1120px] px-10">
        <p className="font-mkt-mono text-[13px] font-semibold tracking-[0.22em] text-[#0668E1]">
          HOW TO
        </p>
        <h2 className="font-display mt-[34px] max-w-[24ch] text-[64px] font-extrabold leading-[1.04] tracking-[-0.048em] text-[#111111]">
          One address. Everything you need to call.
        </h2>
        <p className="mt-[30px] max-w-[48ch] text-[19.5px] leading-[1.6] text-[#6B6D76]">
          Owner, phone, email, property details and comps. What used to mean RPR, a skip tracing
          site and a spreadsheet now takes one search.
        </p>
      </div>

      <DraggableCardRow className="mt-20 lg:mt-28">
        {STEPS.map((step) => (
          <HowToPanel key={step.n} step={step} />
        ))}
      </DraggableCardRow>

      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center gap-5 px-10 pb-[120px] pt-14">
        <Link
          href="/auth/signup"
          className="inline-flex h-[52px] items-center rounded-[10px] bg-[#0668E1] px-[26px] text-[15.5px] font-semibold text-white transition-colors hover:bg-[#0450b0]"
        >
          Get started
        </Link>
        <span className="text-[14.5px] text-[#6B6D76]">
          $29/month · 7-day money-back guarantee · Cancel anytime
        </span>
      </div>
    </section>
  );
}
