import React from 'react';
import { ArrowRight } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    title: 'Proof-of-Work Review',
    sla: 'Within 48 hrs',
    description:
      'We read your repos, architecture notes, or published writing directly—no automated resume screeners.',
  },
  {
    step: '02',
    title: 'Technical / Editorial Deep Dive',
    sla: '45 min async-prepped',
    description:
      'A focused walkthrough of a system you built or edited, discussing tradeoffs, failure modes, and design choices.',
  },
  {
    step: '03',
    title: 'Paid Trial Sprint',
    sla: '1–2 weeks · Paid',
    description:
      'Collaborate asynchronously on a real scoped deliverable inside our stack before making a mutual full-time commitment.',
  },
];

export default function HiringSteps() {
  return (
    <section
      id="hiring-process"
      className="border-b border-[#2E2E2E] bg-[#121212] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#3ECF8E]">
            // hiring_pipeline
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#EDEDED] sm:text-3xl">
            Transparent, 3-Step Process
          </h2>
          <p className="mt-3 text-sm text-[#A1A1AA] sm:text-base">
            No whiteboard trivia or 7-round loops. We optimize for signal,
            speed, and real collaboration.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {STEPS.map((item, idx) => (
            <div
              key={item.step}
              className="relative flex flex-col justify-between rounded-xl border border-[#2E2E2E] bg-[#171717] p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-semibold text-[#3ECF8E]">
                    {item.step}.
                  </span>
                  <span className="rounded border border-[#2E2E2E] bg-[#121212] px-2.5 py-0.5 font-mono text-[11px] text-[#06B6D4]">
                    {item.sla}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold text-[#EDEDED]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {item.description}
                </p>
              </div>

              {idx < STEPS.length - 1 && (
                <div
                  className="pointer-events-none absolute -right-3.5 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-[#2E2E2E] bg-[#121212] p-1 text-[#71717A] lg:block"
                  aria-hidden="true"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
