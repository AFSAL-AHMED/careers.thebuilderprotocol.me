import React from 'react';
import { Search, ArrowRight, MapPin, Clock, Sparkles } from 'lucide-react';
import { PILLARS } from '../data/jobs';

export default function JobList({
  jobs,
  searchQuery,
  onSearchChange,
  selectedPillar,
  onPillarChange,
  onSelectJob,
  onOpenPitch,
}) {
  return (
    <section
      id="open-roles"
      className="border-b border-[#2E2E2E] bg-[#121212] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#3ECF8E]">
              // open_positions
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#EDEDED] sm:text-3xl">
              Open Roles
            </h2>
            <p className="mt-2 text-sm text-[#A1A1AA] sm:text-base">
              Async-first, remote worldwide. Select any role to inspect 90-day
              deliverables and submit proof of work.
            </p>
          </div>
          <div className="font-mono text-xs text-[#71717A]">
            Showing <span className="text-[#EDEDED]">{jobs.length}</span>{' '}
            {jobs.length === 1 ? 'track' : 'tracks'}
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Input */}
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search roles, stack (e.g. Python, MDX)..."
              aria-label="Search open roles"
              className="w-full rounded-lg border border-[#2E2E2E] bg-[#171717] py-2.5 pl-10 pr-4 text-sm text-[#EDEDED] placeholder-[#71717A] transition-colors focus:border-[#3ECF8E]/60 focus:outline-none"
            />
          </div>

          {/* Pillar Filter Pills */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter roles by pillar"
          >
            {PILLARS.map((pillar) => {
              const active = selectedPillar === pillar;
              return (
                <button
                  key={pillar}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onPillarChange(pillar)}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all ${
                    active
                      ? 'border-[#3ECF8E]/50 bg-[#3ECF8E]/15 text-[#3ECF8E]'
                      : 'border-[#2E2E2E] bg-[#171717] text-[#A1A1AA] hover:border-[#3F3F46] hover:text-[#EDEDED]'
                  }`}
                >
                  {pillar}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grouped Role Rows */}
        <div className="mt-6 overflow-hidden rounded-xl border border-[#2E2E2E] bg-[#171717]">
          {jobs.length > 0 ? (
            <div className="divide-y divide-[#2E2E2E]">
              {jobs.map((job) => (
                <button
                  key={job.id}
                  type="button"
                  onClick={() => onSelectJob(job)}
                  className="group flex w-full flex-col gap-4 px-5 py-5 text-left transition-colors hover:bg-[#1F1F1F] focus:bg-[#1F1F1F] focus:outline-none sm:flex-row sm:items-center sm:justify-between sm:px-6"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-base font-semibold text-[#EDEDED] transition-colors group-hover:text-[#3ECF8E]">
                        {job.title}
                      </h3>
                      <span className="rounded border border-[#3ECF8E]/30 bg-[#3ECF8E]/10 px-2 py-0.5 font-mono text-[11px] text-[#3ECF8E]">
                        {job.pillar}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {job.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[#2E2E2E] bg-[#121212] px-2 py-0.5 font-mono text-[11px] text-[#A1A1AA]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-6 sm:justify-end">
                    <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[#71717A]">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#06B6D4]" />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#71717A]" />
                        {job.type}
                      </span>
                    </div>

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#2E2E2E] bg-[#121212] text-[#A1A1AA] transition-all group-hover:border-[#3ECF8E]/40 group-hover:text-[#3ECF8E]">
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="px-6 py-12 text-center">
              <p className="font-mono text-sm text-[#A1A1AA]">
                No roles matched{' '}
                <span className="text-[#EDEDED]">
                  &ldquo;{searchQuery || selectedPillar}&rdquo;
                </span>
                .
              </p>
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  onPillarChange('All');
                }}
                className="mt-4 rounded-md border border-[#2E2E2E] bg-[#121212] px-3.5 py-1.5 font-mono text-xs text-[#3ECF8E] hover:border-[#3ECF8E]/40"
              >
                Reset filters
              </button>
            </div>
          )}

          {/* Bottom Callout Row */}
          <button
            type="button"
            onClick={onOpenPitch}
            className="group flex w-full items-center justify-between gap-4 border-t border-[#2E2E2E] bg-[#141414] px-5 py-4 text-left transition-colors hover:bg-[#1F1F1F] sm:px-6"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#06B6D4]/30 bg-[#06B6D4]/10 text-[#06B6D4]">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              <span className="text-sm text-[#A1A1AA] group-hover:text-[#EDEDED]">
                Don&apos;t see your exact role?{' '}
                <span className="font-medium text-[#EDEDED] underline decoration-[#2E2E2E] underline-offset-4 group-hover:decoration-[#3ECF8E]">
                  Submit an Open Builder Pitch
                </span>
              </span>
            </div>
            <span className="font-mono text-sm text-[#06B6D4] transition-transform group-hover:translate-x-1">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
