import React from 'react';
import {
  GitCommit,
  Code2,
  FileText,
  FlaskConical,
  Compass,
  Zap,
} from 'lucide-react';

const PRINCIPLES = [
  {
    icon: GitCommit,
    title: 'Proof-of-Work Over Pedigrees',
    description:
      'We evaluate shipped repos, live demos, and technical writing—not alma maters or keyword-stuffed CVs.',
  },
  {
    icon: Code2,
    title: 'Default to Open Source',
    description:
      'Everything we build across TBP Labs and Research is designed to be inspected, benchmarked, and forked.',
  },
  {
    icon: FileText,
    title: 'Async & Documentation-Driven',
    description:
      'Clear RFCs, written specs, and uninterrupted deep-work blocks over recurring status meetings.',
  },
  {
    icon: FlaskConical,
    title: 'Negative Results Welcome',
    description:
      'Failed experiments and dead ends are documented openly so the entire builder community learns faster.',
  },
  {
    icon: Compass,
    title: 'High Ownership, Zero Micromanagement',
    description:
      'Own a vertical end-to-end—from initial architecture RFC and prototype to production deployment.',
  },
  {
    icon: Zap,
    title: 'Paid Trial Sprints',
    description:
      'Finalists collaborate on a real, paid micro-project in our actual codebase before committing full-time.',
  },
];

export default function PrinciplesGrid() {
  return (
    <section
      id="how-we-work"
      className="border-b border-[#2E2E2E] bg-[#121212] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#3ECF8E]">
            // operating_principles
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#EDEDED] sm:text-3xl">
            How We Work
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Designed for autonomous builders who prefer shipping code and
            writing clear specs over navigating corporate theater.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-xl border border-[#2E2E2E] bg-[#171717] p-6 transition-all hover:border-[#3ECF8E]/40 hover:bg-[#1F1F1F]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#3ECF8E]/20 bg-[#3ECF8E]/10 text-[#3ECF8E]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-[#EDEDED]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
