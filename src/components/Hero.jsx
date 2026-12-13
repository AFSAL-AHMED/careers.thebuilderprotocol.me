import React, { useState } from 'react';
import { ArrowRight, Terminal, Copy, Check } from 'lucide-react';

const CLI_SNIPPET = `$ npx tbp-apply --check-eligibility
✔ proof_of_work: verified (github / research / demos)
✔ location: remote_worldwide (async_default)
✔ status: accepting_builders [4_open_tracks]`;

const JSON_MANIFEST = `{
  "protocol": "thebuilderprotocol",
  "mode": "remote_first_async",
  "resume_required": false,
  "accepted_proof": ["github_repos", "papers", "live_demos"],
  "review_sla_hours": 48,
  "open_tracks": 4
}`;

export default function Hero({ onOpenPitch }) {
  const [activeTab, setActiveTab] = useState('cli');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const text = activeTab === 'cli' ? CLI_SNIPPET : JSON_MANIFEST;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="relative overflow-hidden border-b border-[#2E2E2E] bg-[#121212]">
      {/* Dot-matrix texture with subtle radial fade */}
      <div
        className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-75"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,rgba(62,207,142,0.08),transparent_60%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#2E2E2E] bg-[#171717]/90 px-3.5 py-1.5 font-mono text-xs tracking-wide text-[#A1A1AA]">
              <span className="h-2 w-2 rounded-full bg-[#3ECF8E] shadow-[0_0_8px_#3ECF8E]" />
              <span>REMOTE-FIRST // OPEN-SOURCE PROTOCOL</span>
            </div>

            <h1 className="mt-6 text-3xl font-bold tracking-tight text-[#EDEDED] sm:text-5xl lg:leading-[1.1]">
              Build in public.{' '}
              <span className="bg-gradient-to-r from-[#3ECF8E] to-[#06B6D4] bg-clip-text text-transparent">
                Ship infrastructure
              </span>{' '}
              for the next generation of builders.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              We are an async-first collective building open research, developer
              tooling, and venture labs. Skip the traditional resume—show us your
              commits, papers, and shipped systems.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#open-roles"
                className="inline-flex items-center gap-2 rounded-md bg-[#3ECF8E] px-5 py-2.5 text-sm font-semibold text-[#121212] transition-all hover:bg-[#49d99a] focus:outline-none focus:ring-2 focus:ring-[#3ECF8E]/50"
              >
                <span>Explore Open Roles</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenPitch}
                className="inline-flex items-center gap-2 rounded-md border border-[#2E2E2E] bg-[#171717] px-5 py-2.5 text-sm font-medium text-[#EDEDED] transition-all hover:border-[#3ECF8E]/40 hover:bg-[#1F1F1F]"
              >
                <span>Pitch a Role</span>
                <span className="font-mono text-[#06B6D4]">→</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Terminal / Protocol Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-[#2E2E2E] bg-[#171717] shadow-2xl shadow-black/60 transition-colors hover:border-[#3ECF8E]/40">
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between border-b border-[#2E2E2E] bg-[#141414] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#2E2E2E]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#2E2E2E]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#2E2E2E]" />
                  <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#71717A]">
                    <Terminal className="h-3.5 w-3.5 text-[#3ECF8E]" />
                    tbp-protocol
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('cli')}
                    className={`rounded px-2 py-0.5 font-mono text-[11px] transition-colors ${
                      activeTab === 'cli'
                        ? 'bg-[#2E2E2E] text-[#EDEDED]'
                        : 'text-[#71717A] hover:text-[#A1A1AA]'
                    }`}
                  >
                    cli
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('json')}
                    className={`rounded px-2 py-0.5 font-mono text-[11px] transition-colors ${
                      activeTab === 'json'
                        ? 'bg-[#2E2E2E] text-[#EDEDED]'
                        : 'text-[#71717A] hover:text-[#A1A1AA]'
                    }`}
                  >
                    tbp-careers.json
                  </button>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="ml-1 rounded p-1 text-[#71717A] transition-colors hover:bg-[#1F1F1F] hover:text-[#EDEDED]"
                    aria-label="Copy snippet"
                    title="Copy snippet"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-[#3ECF8E]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Terminal Body */}
              <div className="p-5 font-mono text-xs leading-6 sm:text-[13px]">
                {activeTab === 'cli' ? (
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-[#EDEDED]">
                      <span className="select-none text-[#06B6D4]">$</span>
                      <span>npx tbp-apply --check-eligibility</span>
                    </div>
                    <div className="pt-2 text-[#A1A1AA]">
                      <span className="text-[#3ECF8E]">✔</span>{' '}
                      <span className="text-[#EDEDED]">proof_of_work:</span>{' '}
                      verified (github / research / demos)
                    </div>
                    <div className="text-[#A1A1AA]">
                      <span className="text-[#3ECF8E]">✔</span>{' '}
                      <span className="text-[#EDEDED]">location:</span>{' '}
                      remote_worldwide (async_default)
                    </div>
                    <div className="text-[#A1A1AA]">
                      <span className="text-[#3ECF8E]">✔</span>{' '}
                      <span className="text-[#EDEDED]">status:</span>{' '}
                      accepting_builders{' '}
                      <span className="text-[#06B6D4]">[4_open_tracks]</span>
                    </div>
                  </div>
                ) : (
                  <pre className="overflow-x-auto text-[#A1A1AA]">
                    <code>{JSON_MANIFEST}</code>
                  </pre>
                )}

                <div className="mt-5 flex items-center justify-between border-t border-[#2E2E2E] pt-3 text-[11px] text-[#71717A]">
                  <span>node &gt;= 20 · async-ready</span>
                  <span className="text-[#3ECF8E]">● protocol_active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
