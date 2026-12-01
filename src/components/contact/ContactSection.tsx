import React, { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { usePortfolio } from '../../contexts/PortfolioContext';

export const ContactSection: React.FC = () => {
  const { showToast, playSound, setResumeOpen } = usePortfolio();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Honest message composer (validates input & either opens mailto when configured or copies formatted draft)
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageText, setMessageText] = useState('');
  const [formError, setFormError] = useState('');
  const [draftPrepared, setDraftPrepared] = useState(false);

  const handleCopy = async (key: string, value: string, label: string) => {
    playSound('success');
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      showToast(`${label} copied to clipboard`);
      window.setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      showToast('Copy not supported in this browser context');
    }
  };

  const handlePrepareMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = senderName.trim();
    const cleanEmail = senderEmail.trim();
    const cleanMsg = messageText.trim();

    if (!cleanName || cleanName.length < 2) {
      setFormError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!cleanMsg || cleanMsg.length < 10) {
      setFormError('Please enter a brief message (at least 10 characters).');
      return;
    }

    setFormError('');
    playSound('success');

    const formattedDraft = `From: ${cleanName} (${cleanEmail})\n\n${cleanMsg}`;

    if (PROFILE.contact.emailAddress) {
      const subject = encodeURIComponent(
        `Portfolio Inquiry from ${cleanName}`,
      );
      const body = encodeURIComponent(formattedDraft);
      window.location.href = `mailto:${PROFILE.contact.emailAddress}?subject=${subject}&body=${body}`;
      setDraftPrepared(true);
      showToast('Opened your default email client with the draft');
      return;
    }

    // Honest fallback: no backend or direct email configured yet — copy draft for LinkedIn messaging
    try {
      await navigator.clipboard.writeText(formattedDraft);
      setDraftPrepared(true);
      showToast('Message draft copied — paste directly on LinkedIn');
    } catch {
      setDraftPrepared(true);
      showToast('Message draft validated and ready below');
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono-code text-xs font-medium text-[#0072D6] dark:text-[#00C8FF]">
              09. Contact Command Center
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-[#F0F8FF]"
            >
              LET&apos;S BUILD SOMETHING INTELLIGENT.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              playSound('open');
              setResumeOpen(true);
            }}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#0072D6] dark:border-[#00C8FF]/30 dark:bg-[#071426] dark:text-[#F0F8FF] lg:self-auto"
          >
            <FileText className="h-4 w-4 text-[#0072D6] dark:text-[#00C8FF]" aria-hidden="true" />
            <span>Open Digital Resume</span>
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Contact Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {/* Real Verified LinkedIn Profile */}
            <article className="flex flex-col justify-between rounded-2xl border border-[#0072D6]/35 bg-white p-6 shadow-sm transition-all hover:border-[#0072D6] dark:border-[#00C8FF]/35 dark:bg-[#071426] dark:hover:border-[#00F0FF]">
              <div>
                <div className="flex items-center justify-between">
                  <Linkedin
                    className="h-5 w-5 text-[#0072D6] dark:text-[#00F0FF]"
                    aria-hidden="true"
                  />
                  <span className="font-mono-code text-[11px] text-[#0072D6] dark:text-[#00C8FF]">
                    Verified Profile
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-950 dark:text-[#F0F8FF]">
                  LinkedIn
                </h3>
                <p className="mt-1 break-all text-xs text-slate-600 dark:text-[#91A7C5]">
                  {PROFILE.contact.linkedInHandle}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-2">
                <a
                  href={PROFILE.contact.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0072D6] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#005EB3] dark:bg-[#008CFF] dark:hover:bg-[#0074D6]"
                >
                  <span>Connect</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      'linkedin',
                      PROFILE.contact.linkedInUrl,
                      'LinkedIn URL',
                    )
                  }
                  aria-label="Copy LinkedIn profile URL"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:border-[#0072D6] dark:border-[#91A7C5]/25 dark:text-[#91A7C5] dark:hover:text-white"
                >
                  {copiedKey === 'linkedin' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedKey === 'linkedin' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </article>

            {/* Location Card */}
            <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-[#91A7C5]/18 dark:bg-[#071426]">
              <div>
                <div className="flex items-center justify-between">
                  <MapPin
                    className="h-5 w-5 text-[#0072D6] dark:text-[#00C8FF]"
                    aria-hidden="true"
                  />
                  <span className="font-mono-code text-[11px] text-slate-500 dark:text-[#6F89AB]">
                    Location
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-950 dark:text-[#F0F8FF]">
                  Nagapattinam
                </h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-[#91A7C5]">
                  Tamil Nadu, India · E.G.S. Pillay Engineering College
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  handleCopy('location', PROFILE.location, 'Location')
                }
                className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:border-[#0072D6] dark:border-[#91A7C5]/25 dark:text-[#91A7C5] dark:hover:text-white"
              >
                {copiedKey === 'location' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{copiedKey === 'location' ? 'Copied' : 'Copy Location'}</span>
              </button>
            </article>

            {/* GitHub Placeholder Card (Honestly Labeled) */}
            <article className="flex flex-col justify-between rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 p-6 dark:border-[#91A7C5]/25 dark:bg-[#071426]/65">
              <div>
                <div className="flex items-center justify-between">
                  <Github
                    className="h-5 w-5 text-slate-500 dark:text-[#91A7C5]"
                    aria-hidden="true"
                  />
                  <span className="font-mono-code text-[11px] text-amber-700 dark:text-amber-300">
                    Placeholder
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-[#F0F8FF]">
                  GitHub
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-[#91A7C5]">
                  {PROFILE.contact.githubPlaceholderLabel}. Configurable in{' '}
                  <code className="font-mono-code">src/data/profile.ts</code>.
                </p>
              </div>
            </article>

            {/* Email Placeholder Card (Honestly Labeled) */}
            <article className="flex flex-col justify-between rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 p-6 dark:border-[#91A7C5]/25 dark:bg-[#071426]/65">
              <div>
                <div className="flex items-center justify-between">
                  <Mail
                    className="h-5 w-5 text-slate-500 dark:text-[#91A7C5]"
                    aria-hidden="true"
                  />
                  <span className="font-mono-code text-[11px] text-amber-700 dark:text-amber-300">
                    Placeholder
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-[#F0F8FF]">
                  Direct Email
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-[#91A7C5]">
                  {PROFILE.contact.emailPlaceholderLabel}. Once configured,
                  direct <code>mailto:</code> links activate automatically.
                </p>
              </div>
            </article>
          </div>

          {/* Right: Honest Message Draft Composer */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-6 dark:border-[#00C8FF]/22 dark:bg-[#071426]">
            <h3 className="font-display text-xl font-bold text-slate-950 dark:text-[#F0F8FF]">
              Compose an Inquiry Draft
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-[#91A7C5]">
              This static portfolio does not silently claim to deliver emails
              without a backend. Validating this form prepares and copies your
              formatted message so you can send it directly via LinkedIn (or
              your mail app once an email address is configured).
            </p>

            <form onSubmit={handlePrepareMessage} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-[#91A7C5]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0072D6] focus:outline-none dark:border-[#91A7C5]/25 dark:bg-[#030712] dark:text-[#F0F8FF] dark:focus:border-[#00C8FF]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-[#91A7C5]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0072D6] focus:outline-none dark:border-[#91A7C5]/25 dark:bg-[#030712] dark:text-[#F0F8FF] dark:focus:border-[#00C8FF]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 dark:text-[#91A7C5]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Share an idea, collaboration opportunity, or question about NEXUS AI or AVENIQ..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 p-3.5 text-sm text-slate-900 focus:border-[#0072D6] focus:outline-none dark:border-[#91A7C5]/25 dark:bg-[#030712] dark:text-[#F0F8FF] dark:focus:border-[#00C8FF]"
                />
              </div>

              {formError && (
                <p
                  role="alert"
                  className="text-xs font-medium text-rose-600 dark:text-rose-400"
                >
                  {formError}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0072D6] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#005EB3] dark:bg-[#008CFF] dark:hover:bg-[#0074D6]"
                >
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {PROFILE.contact.emailAddress
                      ? 'Open Email Draft'
                      : 'Validate & Copy Draft'}
                  </span>
                </button>

                {draftPrepared && (
                  <a
                    href={PROFILE.contact.linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0072D6] hover:underline dark:text-[#00F0FF]"
                  >
                    <span>Send via LinkedIn</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
