import React, { useState } from 'react';
import { Award, Eye, Plus, ShieldCheck, Upload, X } from 'lucide-react';
import { usePortfolio } from '../../contexts/PortfolioContext';

interface PreviewCertificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  notes: string;
}

export const CertificationsSection: React.FC = () => {
  const { playSound, showToast } = usePortfolio();
  // Honest empty default: zero fabricated certificates
  const [localPreviews, setLocalPreviews] = useState<PreviewCertificate[]>([]);
  const [uploadFormOpen, setUploadFormOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState<PreviewCertificate | null>(
    null,
  );

  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');

  const handleAddPreview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !issuer.trim()) {
      setFormError('Please provide both a credential title and issuing organization.');
      return;
    }
    setFormError('');
    const newCert: PreviewCertificate = {
      id: `local-${Date.now()}`,
      title: title.trim(),
      issuer: issuer.trim(),
      date: date.trim() || 'Date pending',
      notes:
        notes.trim() ||
        'Added as a local browser preview entry for testing the credential gallery layout.',
    };
    setLocalPreviews((prev) => [newCert, ...prev]);
    setTitle('');
    setIssuer('');
    setDate('');
    setNotes('');
    setUploadFormOpen(false);
    playSound('success');
    showToast('Added local credential preview (session only)');
  };

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative border-b border-slate-200/80 bg-[#E8F2FE]/45 py-20 lg:py-28 dark:border-[#91A7C5]/12 dark:bg-[#050C1A]"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono-code text-xs font-medium text-[#0072D6] dark:text-[#00C8FF]">
              06. Verified Credential Gallery
            </p>
            <h2
              id="certifications-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-[#F0F8FF]"
            >
              Certifications
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              playSound('click');
              setUploadFormOpen((prev) => !prev);
            }}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#0072D6] dark:border-[#00C8FF]/30 dark:bg-[#071426] dark:text-[#F0F8FF] dark:hover:border-[#00F0FF] lg:self-auto"
          >
            <Upload className="h-3.5 w-3.5 text-[#0072D6] dark:text-[#00C8FF]" aria-hidden="true" />
            <span>
              {uploadFormOpen
                ? 'Close Preview Uploader'
                : 'Preview Future Certificate Entry'}
            </span>
          </button>
        </div>

        {/* Optional Local Preview Form supporting future certificate uploads */}
        {uploadFormOpen && (
          <form
            onSubmit={handleAddPreview}
            className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-[#00C8FF]/25 dark:bg-[#071426]"
          >
            <p className="font-mono-code text-xs text-[#0072D6] dark:text-[#00C8FF]">
              Local Session Preview Only · Not Published Globally
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-slate-950 dark:text-[#F0F8FF]">
              Test Certificate Gallery Slot
            </h3>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="cert-title"
                  className="block text-xs font-semibold text-slate-700 dark:text-[#91A7C5]"
                >
                  Certificate Title *
                </label>
                <input
                  id="cert-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Machine Learning Specialization"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#0072D6] focus:outline-none dark:border-[#91A7C5]/25 dark:bg-[#030712] dark:text-[#F0F8FF]"
                />
              </div>
              <div>
                <label
                  htmlFor="cert-issuer"
                  className="block text-xs font-semibold text-slate-700 dark:text-[#91A7C5]"
                >
                  Issuing Organization *
                </label>
                <input
                  id="cert-issuer"
                  type="text"
                  value={issuer}
                  onChange={(e) => setIssuer(e.target.value)}
                  placeholder="e.g. Verified Provider"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#0072D6] focus:outline-none dark:border-[#91A7C5]/25 dark:bg-[#030712] dark:text-[#F0F8FF]"
                />
              </div>
              <div>
                <label
                  htmlFor="cert-date"
                  className="block text-xs font-semibold text-slate-700 dark:text-[#91A7C5]"
                >
                  Issue Date
                </label>
                <input
                  id="cert-date"
                  type="text"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  placeholder="e.g. 2027"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#0072D6] focus:outline-none dark:border-[#91A7C5]/25 dark:bg-[#030712] dark:text-[#F0F8FF]"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="cert-notes"
                className="block text-xs font-semibold text-slate-700 dark:text-[#91A7C5]"
              >
                Verification Details / Notes
              </label>
              <input
                id="cert-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Credential ID or verification link once earned"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#0072D6] focus:outline-none dark:border-[#91A7C5]/25 dark:bg-[#030712] dark:text-[#F0F8FF]"
              />
            </div>

            {formError && (
              <p
                role="alert"
                className="mt-3 text-xs font-medium text-rose-600 dark:text-rose-400"
              >
                {formError}
              </p>
            )}

            <div className="mt-4 flex items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0072D6] px-4 py-2 text-xs font-semibold text-white dark:bg-[#008CFF]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add Local Preview</span>
              </button>
              <button
                type="button"
                onClick={() => setUploadFormOpen(false)}
                className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-[#91A7C5]"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Clean Honest Empty State */}
        {localPreviews.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm sm:p-14 dark:border-[#91A7C5]/18 dark:bg-[#071426]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0072D6]/10 text-[#0072D6] dark:bg-[#008CFF]/15 dark:text-[#00C8FF]">
              <ShieldCheck className="h-7 w-7" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-slate-950 dark:text-[#F0F8FF]">
              Verified Credentials Will Be Added As Earned
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-[#91A7C5]">
              No third-party certifications are listed here yet. As a first-year
              B.E. Artificial Intelligence &amp; Machine Learning student, I
              keep this gallery strictly honest—only displaying verified
              certificates once officially completed and verifiable.
            </p>
            <p className="mt-4 font-mono-code text-xs text-slate-500 dark:text-[#6F89AB]">
              Gallery infrastructure ready · Supports future uploads &amp;
              individual credential detail views
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {localPreviews.map((cert) => (
              <article
                key={cert.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-[#00C8FF]/25 dark:bg-[#071426]"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono-code text-[#0072D6] dark:text-[#00C8FF]">
                    Local Preview · {cert.date}
                  </span>
                  <Award className="h-4 w-4 text-[#0072D6] dark:text-[#00C8FF]" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-slate-950 dark:text-[#F0F8FF]">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-[#91A7C5]">
                  {cert.issuer}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0072D6] hover:underline dark:text-[#00F0FF]"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Inspect Detail View</span>
                </button>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Individual Certificate Detail Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-detail-title"
          className="fixed inset-0 z-[75] flex items-center justify-center bg-slate-950/75 p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl dark:border-[#00C8FF]/30 dark:bg-[#071426] dark:text-[#F0F8FF]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-code text-xs text-[#0072D6] dark:text-[#00C8FF]">
                  Local Session Preview · {selectedCert.date}
                </p>
                <h3
                  id="cert-detail-title"
                  className="mt-1 font-display text-xl font-bold"
                >
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close certificate details"
                onClick={() => setSelectedCert(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-[#91A7C5] dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-sm font-medium text-slate-700 dark:text-[#91A7C5]">
              Issuer: {selectedCert.issuer}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#91A7C5]">
              {selectedCert.notes}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
