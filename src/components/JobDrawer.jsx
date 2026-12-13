import React, { useEffect, useState } from 'react';
import {
  X,
  MapPin,
  Clock,
  Terminal,
  CheckCircle2,
  Send,
  AlertCircle,
} from 'lucide-react';

const INITIAL_FORM = {
  name: '',
  email: '',
  githubUrl: '',
  projectUrl: '',
  summary: '',
};

function isValidUrl(value) {
  try {
    const url = new URL(value.trim());
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export default function JobDrawer({ job, onClose }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedReceipt, setSubmittedReceipt] = useState(null);

  // Reset form state when switching roles or opening/closing
  useEffect(() => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedReceipt(null);
  }, [job?.id]);

  // Close on Escape key & lock body scroll when open
  useEffect(() => {
    if (!job) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [job, onClose]);

  if (!job) return null;

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Name is required.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!isValidUrl(form.githubUrl)) {
      nextErrors.githubUrl = 'Enter a valid https:// GitHub or portfolio URL.';
    }
    if (!isValidUrl(form.projectUrl)) {
      nextErrors.projectUrl = 'Enter a valid https:// project, repo, or paper URL.';
    }
    if (form.summary.trim().length < 30) {
      nextErrors.summary =
        'Tell us a bit more (at least 30 characters) about what you built and how it works.';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const receiptId = `tbp_${Math.random().toString(36).slice(2, 8)}`;
    setSubmittedReceipt({
      id: receiptId,
      role: job.title,
      applicant: form.name.trim(),
      timestamp: new Date().toISOString(),
    });
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-job-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-[#2E2E2E] bg-[#121212] shadow-2xl">
        {/* Sticky Drawer Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#2E2E2E] bg-[#171717] px-6 py-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded border border-[#3ECF8E]/30 bg-[#3ECF8E]/10 px-2 py-0.5 font-mono text-[11px] text-[#3ECF8E]">
                {job.pillar}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-[#71717A]">
                <MapPin className="h-3 w-3 text-[#06B6D4]" />
                {job.location}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-[#71717A]">
                <Clock className="h-3 w-3" />
                {job.type}
              </span>
            </div>
            <h2
              id="drawer-job-title"
              className="mt-2.5 text-xl font-bold tracking-tight text-[#EDEDED] sm:text-2xl"
            >
              {job.title}
            </h2>
            {job.compensation && (
              <p className="mt-1 font-mono text-xs text-[#A1A1AA]">
                Compensation: <span className="text-[#EDEDED]">{job.compensation}</span>
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-[#2E2E2E] bg-[#121212] p-2 text-[#A1A1AA] transition-colors hover:border-[#3ECF8E]/40 hover:text-[#EDEDED]"
            aria-label="Close role details"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="space-y-8">
            {/* Overview */}
            <section>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#3ECF8E]">
                // role_overview
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                {job.overview}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {job.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#2E2E2E] bg-[#171717] px-2.5 py-1 font-mono text-xs text-[#EDEDED]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            {/* First 90 Days Deliverables */}
            <section className="rounded-xl border border-[#2E2E2E] bg-[#171717] p-5">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#06B6D4]">
                // first_90_days_deliverables
              </h3>
              <ul className="mt-3.5 space-y-2.5">
                {job.deliverables90Days.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A1A1AA]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3ECF8E]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* What We Look For */}
            <section>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#EDEDED]">
                // what_we_look_for
              </h3>
              <ul className="mt-3 space-y-2.5">
                {job.whatWeLookFor.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A1A1AA]"
                  >
                    <span className="font-mono text-xs text-[#3ECF8E]">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Embedded Proof-of-Work Application Form */}
            <section className="border-t border-[#2E2E2E] pt-7">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-[#3ECF8E]" />
                <h3 className="text-base font-semibold text-[#EDEDED]">
                  {job.isPitch
                    ? 'Submit Your Open Builder Pitch'
                    : 'Proof-of-Work Application'}
                </h3>
              </div>
              <p className="mt-1 text-xs text-[#71717A]">
                No PDF resumes required. Reviewed directly by builders within 48 hours.
              </p>

              {submittedReceipt ? (
                <div className="mt-5 overflow-hidden rounded-xl border border-[#3ECF8E]/40 bg-[#171717]">
                  <div className="flex items-center gap-2 border-b border-[#2E2E2E] bg-[#141414] px-4 py-2.5 font-mono text-xs text-[#3ECF8E]">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>tbp-apply — submission_confirmed</span>
                  </div>
                  <div className="space-y-2 p-5 font-mono text-xs leading-6 text-[#A1A1AA]">
                    <div>
                      <span className="text-[#3ECF8E]">✔</span>{' '}
                      <span className="text-[#EDEDED]">receipt_id:</span>{' '}
                      {submittedReceipt.id}
                    </div>
                    <div>
                      <span className="text-[#3ECF8E]">✔</span>{' '}
                      <span className="text-[#EDEDED]">track:</span>{' '}
                      {submittedReceipt.role}
                    </div>
                    <div>
                      <span className="text-[#3ECF8E]">✔</span>{' '}
                      <span className="text-[#EDEDED]">builder:</span>{' '}
                      {submittedReceipt.applicant}
                    </div>
                    <div>
                      <span className="text-[#3ECF8E]">✔</span>{' '}
                      <span className="text-[#EDEDED]">review_sla:</span>{' '}
                      within_48_hours
                    </div>
                    <p className="pt-2 font-sans text-xs text-[#A1A1AA]">
                      We&apos;ve logged your proof-of-work links and will reach
                      out via email with next steps.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="tbp-name"
                        className="block font-mono text-xs text-[#A1A1AA]"
                      >
                        Name *
                      </label>
                      <input
                        id="tbp-name"
                        type="text"
                        value={form.name}
                        onChange={handleChange('name')}
                        placeholder="Ada Lovelace"
                        className="mt-1.5 w-full rounded-lg border border-[#2E2E2E] bg-[#171717] px-3.5 py-2.5 text-sm text-[#EDEDED] placeholder-[#71717A] focus:border-[#3ECF8E]/60 focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                          <AlertCircle className="h-3 w-3" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="tbp-email"
                        className="block font-mono text-xs text-[#A1A1AA]"
                      >
                        Email *
                      </label>
                      <input
                        id="tbp-email"
                        type="email"
                        value={form.email}
                        onChange={handleChange('email')}
                        placeholder="ada@example.dev"
                        className="mt-1.5 w-full rounded-lg border border-[#2E2E2E] bg-[#171717] px-3.5 py-2.5 text-sm text-[#EDEDED] placeholder-[#71717A] focus:border-[#3ECF8E]/60 focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                          <AlertCircle className="h-3 w-3" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="tbp-github"
                        className="block font-mono text-xs text-[#A1A1AA]"
                      >
                        GitHub / Portfolio URL *
                      </label>
                      <input
                        id="tbp-github"
                        type="url"
                        value={form.githubUrl}
                        onChange={handleChange('githubUrl')}
                        placeholder="https://github.com/username"
                        className="mt-1.5 w-full rounded-lg border border-[#2E2E2E] bg-[#171717] px-3.5 py-2.5 font-mono text-xs text-[#EDEDED] placeholder-[#71717A] focus:border-[#3ECF8E]/60 focus:outline-none"
                      />
                      {errors.githubUrl && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                          <AlertCircle className="h-3 w-3" />
                          {errors.githubUrl}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="tbp-project"
                        className="block font-mono text-xs text-[#A1A1AA]"
                      >
                        Best Project / Paper Link *
                      </label>
                      <input
                        id="tbp-project"
                        type="url"
                        value={form.projectUrl}
                        onChange={handleChange('projectUrl')}
                        placeholder="https://github.com/user/repo"
                        className="mt-1.5 w-full rounded-lg border border-[#2E2E2E] bg-[#171717] px-3.5 py-2.5 font-mono text-xs text-[#EDEDED] placeholder-[#71717A] focus:border-[#3ECF8E]/60 focus:outline-none"
                      />
                      {errors.projectUrl && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                          <AlertCircle className="h-3 w-3" />
                          {errors.projectUrl}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="tbp-summary"
                      className="block font-mono text-xs text-[#A1A1AA]"
                    >
                      What did you build and how does it work? *
                    </label>
                    <textarea
                      id="tbp-summary"
                      rows={4}
                      value={form.summary}
                      onChange={handleChange('summary')}
                      placeholder="Walk us through the architecture, tradeoffs, or negative results of the project you linked above..."
                      className="mt-1.5 w-full rounded-lg border border-[#2E2E2E] bg-[#171717] px-3.5 py-2.5 text-sm text-[#EDEDED] placeholder-[#71717A] focus:border-[#3ECF8E]/60 focus:outline-none"
                    />
                    {errors.summary && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                        <AlertCircle className="h-3 w-3" />
                        {errors.summary}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#3ECF8E] to-[#06B6D4] px-5 py-3 text-sm font-semibold text-[#121212] transition-all hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#3ECF8E]/50"
                  >
                    <Send className="h-4 w-4" />
                    <span>Submit Proof of Work</span>
                  </button>
                </form>
              )}
            </section>
          </div>
        </div>
      </aside>
    </div>
  );
}
