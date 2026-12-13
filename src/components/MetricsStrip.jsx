import React from 'react';

const METRICS = [
  {
    value: '100%',
    label: 'Remote & Async-First',
  },
  {
    value: 'Open',
    label: 'Research & Tooling Default',
  },
  {
    value: '48 hrs',
    label: 'Proof-of-Work Review SLA',
  },
  {
    value: '4 Pillars',
    label: 'Labs · Research · Community · Venture',
  },
];

export default function MetricsStrip() {
  return (
    <section
      id="open-source"
      aria-label="Ecosystem Metrics"
      className="border-b border-[#2E2E2E] bg-[#121212]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 divide-y divide-[#2E2E2E] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`px-2 py-7 sm:px-6 ${
                idx === 1 ? 'sm:border-l sm:border-[#2E2E2E] lg:border-l-0' : ''
              } ${
                idx >= 2 ? 'sm:border-t sm:border-[#2E2E2E] lg:border-t-0' : ''
              } ${idx === 3 ? 'sm:border-l sm:border-[#2E2E2E] lg:border-l-0' : ''}`}
            >
              <div className="font-mono text-2xl font-semibold tracking-tight text-[#EDEDED] sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1.5 font-mono text-xs text-[#71717A]">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
