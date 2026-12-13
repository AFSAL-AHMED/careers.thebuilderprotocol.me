import React, { useState } from 'react';
import { ArrowUpRight, Menu, X, Star } from 'lucide-react';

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

const NAV_LINKS = [
  { label: 'How We Work', href: '#how-we-work' },
  { label: 'Open Source', href: '#open-source' },
  { label: 'Open Roles', href: '#open-roles' },
  { label: 'Hiring Process', href: '#hiring-process' },
];

export default function Navbar({ openRolesCount = 4 }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#2E2E2E] bg-[#121212]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Geometric TBP icon + wordmark + / careers badge */}
        <a
          href="#"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="The Builder Protocol Careers Home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#2E2E2E] bg-[#171717] transition-colors group-hover:border-[#3ECF8E]/50">
            <svg
              width="18"
              height="18"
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
                strokeOpacity="0.85"
              />
            </svg>
          </span>
          <span className="text-sm font-semibold tracking-tight text-[#EDEDED] sm:text-base">
            thebuilderprotocol
          </span>
          <span className="rounded border border-[#2E2E2E] bg-[#171717] px-2 py-0.5 font-mono text-xs text-[#3ECF8E]">
            / careers
          </span>
        </a>

        {/* Center: Navigation Links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#A1A1AA] transition-colors hover:text-[#EDEDED]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: GitHub pill badge + View Open Roles CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="https://github.com/thebuilderprotocol"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#2E2E2E] bg-[#171717] px-3 py-1.5 font-mono text-xs text-[#A1A1AA] transition-all hover:border-[#3ECF8E]/40 hover:bg-[#1F1F1F] hover:text-[#EDEDED]"
          >
            <GitHubIcon className="h-3.5 w-3.5 text-[#EDEDED]" />
            <span>OSS</span>
            <span className="h-3 w-px bg-[#2E2E2E]" />
            <span className="inline-flex items-center gap-1 text-[#3ECF8E]">
              <Star className="h-3 w-3 fill-[#3ECF8E]/20 text-[#3ECF8E]" />
              2.4k
            </span>
          </a>

          <a
            href="#open-roles"
            className="inline-flex items-center gap-1.5 rounded-md bg-gradient-to-r from-[#3ECF8E] to-[#06B6D4] px-3.5 py-1.5 text-xs font-semibold text-[#121212] shadow-sm transition-all hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#3ECF8E]/50"
          >
            <span>View Open Roles</span>
            <span className="rounded bg-[#121212]/15 px-1.5 py-0.5 font-mono text-[10px]">
              {openRolesCount}
            </span>
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md border border-[#2E2E2E] bg-[#171717] p-2 text-[#A1A1AA] hover:text-[#EDEDED] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#2E2E2E] bg-[#121212] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-[#A1A1AA] hover:bg-[#171717] hover:text-[#EDEDED]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-3 border-t border-[#2E2E2E] pt-3">
              <a
                href="https://github.com/thebuilderprotocol"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#2E2E2E] bg-[#171717] px-3 py-2 font-mono text-xs text-[#A1A1AA]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>2.4k stars</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href="#open-roles"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-md bg-[#3ECF8E] px-3 py-2 text-center text-xs font-semibold text-[#121212]"
              >
                View Open Roles ({openRolesCount})
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
