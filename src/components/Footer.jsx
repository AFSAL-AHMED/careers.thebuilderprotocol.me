import React from 'react';
import { ArrowUpRight } from 'lucide-react';

function GitHubIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0.5C5.65 0.5 0.5 5.65 0.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.78 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35 0.5 12 0.5Z" />
    </svg>
  );
}

const ECOSYSTEM_LINKS = [
  { label: 'thebuilderprotocol.me', href: 'https://thebuilderprotocol.me' },
  { label: 'learn.thebuilderprotocol.me', href: 'https://learn.thebuilderprotocol.me' },
  {
    label: 'documentation.thebuilderprotocol.me',
    href: 'https://documentation.thebuilderprotocol.me',
  },
];

const NAVIGATION_LINKS = [
  { label: 'How We Work', href: '#how-we-work' },
  { label: 'Open Source', href: '#open-source' },
  { label: 'Open Roles', href: '#open-roles' },
  { label: 'Hiring Process', href: '#hiring-process' },
];

export default function Footer() {
  return (
    <footer className="bg-[#121212] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded border border-[#2E2E2E] bg-[#171717]">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M4 6.5L12 2L20 6.5V17.5L12 22L4 17.5V6.5Z"
                    stroke="#3ECF8E"
                    strokeWidth="1.75"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 2V12M12 12L20 6.5M12 12L4 6.5M12 12V22"
                    stroke="#06B6D4"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="text-sm font-semibold text-[#EDEDED]">
                The Builder Protocol
              </span>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#71717A]">
              An async-first collective building open research, developer
              tooling, and venture labs in public.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#2E2E2E] bg-[#171717] px-3 py-1 font-mono text-[11px] text-[#A1A1AA]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3ECF8E]" />
              <span>All systems operational</span>
            </div>
          </div>

          {/* Ecosystem Column */}
          <div className="md:col-span-4">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#EDEDED]">
              Ecosystem
            </h4>
            <ul className="mt-4 space-y-2.5">
              {ECOSYSTEM_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#A1A1AA] transition-colors hover:text-[#3ECF8E]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3 w-3 text-[#71717A]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Portal & Socials Column */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#EDEDED]">
              Careers &amp; Community
            </h4>
            <ul className="mt-4 space-y-2.5">
              {NAVIGATION_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs text-[#A1A1AA] transition-colors hover:text-[#EDEDED]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-1">
                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com/thebuilderprotocol"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#2E2E2E] bg-[#171717] px-2.5 py-1.5 font-mono text-xs text-[#A1A1AA] transition-colors hover:border-[#3ECF8E]/40 hover:text-[#EDEDED]"
                    aria-label="GitHub"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href="https://x.com/builderprotocol"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#2E2E2E] bg-[#171717] px-2.5 py-1.5 font-mono text-xs text-[#A1A1AA] transition-colors hover:border-[#3ECF8E]/40 hover:text-[#EDEDED]"
                    aria-label="X (formerly Twitter)"
                  >
                    <span>𝕏</span>
                    <span>@builderprotocol</span>
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#2E2E2E] pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-[#71717A]">
            © {new Date().getFullYear()} The Builder Protocol. Built in public.
          </p>
          <p className="font-mono text-xs text-[#71717A]">
            careers.thebuilderprotocol.me
          </p>
        </div>
      </div>
    </footer>
  );
}
