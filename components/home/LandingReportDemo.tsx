'use client';

import { Download, FileText, Mail, Phone } from 'lucide-react';
import { DemoToolbar } from '@/components/home/LandingDemoToolbar';

/** Illustrated card for the "Reach out with a report" How To step. Placeholder data only. */
export function LandingReportDemo() {
  return (
    <div className="relative w-full">
      <div className="relative flex min-h-[420px] flex-col overflow-hidden rounded-[16px] border border-[#0668E1]/10 bg-gradient-to-br from-white via-[#F6FAFF] to-[#E8F1FE] p-6 sm:p-8">
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#0668E1]/[0.08] blur-3xl" />

        <div className="relative z-[1] flex flex-1 flex-col">
          <DemoToolbar light label="Owner & report" icons={[Phone, Mail, FileText]} />

          <div className="mt-1 grid flex-1 gap-4 rounded-xl border border-dashed border-[#0668E1]/20 p-5 sm:grid-cols-2">
            <div className="rounded-lg border border-[#0668E1]/10 bg-white p-4 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6B6D76]">Owner</p>
              <p className="mt-1.5 text-lg font-semibold text-[#111111]">Marjorie Kessler</p>
              <div className="mt-3 space-y-2 text-xs text-[#5B6472]">
                <p className="flex items-center gap-1.5">
                  <Phone size={12} className="shrink-0" /> (555) 019-4271 · mobile
                </p>
                <p className="flex items-center gap-1.5">
                  <Phone size={12} className="shrink-0" /> (555) 014-8820 · landline
                </p>
                <p className="flex items-center gap-1.5">
                  <Mail size={12} className="shrink-0" /> marjorie.kessler@fakemail.demo
                </p>
              </div>
            </div>

            <div className="flex flex-col rounded-lg border border-[#0668E1]/10 bg-white p-4 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6B6D76]">CMA report</p>
              <div className="mt-2 flex-1 space-y-1.5">
                <div className="h-2 w-3/4 rounded-full bg-[#0668E1]/15" />
                <div className="h-2 w-full rounded-full bg-[#0668E1]/10" />
                <div className="h-2 w-5/6 rounded-full bg-[#0668E1]/10" />
                <div className="mt-3 h-16 rounded-md bg-[#0668E1]/[0.06]" />
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 self-start rounded-full bg-[#0668E1] px-3 py-1.5 text-xs font-semibold text-white">
                <Download size={12} /> Download PDF
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingReportDemo;
