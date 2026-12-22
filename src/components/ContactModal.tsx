import React, { useEffect, useState } from 'react';
import { usePortfolioRouter } from '../context/RouterContext';

const DESIGNER_EMAIL = 'thuynm2610@gmail.com';

const TIME_SLOTS = [
  'Tue · 10:00 AM PST',
  'Wed · 2:30 PM PST',
  'Thu · 9:30 AM PST',
  'Fri · 11:00 AM PST',
];

export const ContactModal: React.FC = () => {
  const { contactOpen, closeContact } = usePortfolioRouter();
  const [copied, setCopied] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string>(TIME_SLOTS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!contactOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeContact();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [contactOpen, closeContact]);

  if (!contactOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(DESIGNER_EMAIL);
    } catch {
      // Fallback ignored cleanly
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    closeContact();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04111F]/45 p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-[540px] bg-[var(--color-card)] border border-[var(--color-hairline)] rounded-[24px] p-6 md:p-9 text-[var(--color-ink)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-[var(--color-hairline)]">
          <div>
            <p className="type-overline text-[var(--color-ink-muted)] mb-1">Contact &amp; Inquiries</p>
            <h2 id="contact-modal-title" className="type-h2 text-[var(--color-ink)]">
              Let&apos;s start a conversation
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close contact dialog"
            className="px-4 py-2 inline-flex items-center justify-center type-body-xs-sb text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-full transition-colors whitespace-nowrap shrink-0"
          >
            Close
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 pb-6 border-b border-[var(--color-hairline)]">
          <a
            href={`mailto:${DESIGNER_EMAIL}?subject=Portfolio%20Inquiry`}
            className="inline-flex items-center justify-center px-5 py-2.5 bg-[var(--color-accent-soft)] hover:bg-[var(--color-accent-soft-hover)] text-[var(--color-ink)] type-body-xs-sb rounded-full transition-colors whitespace-nowrap"
          >
            Open mail app
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center px-5 py-2.5 bg-[var(--color-surface)] border border-[var(--color-hairline)] hover:border-[var(--color-accent)] text-[var(--color-ink)] type-body-xs-sb rounded-full transition-colors whitespace-nowrap"
          >
            {copied ? `Copied ${DESIGNER_EMAIL}` : `Copy ${DESIGNER_EMAIL}`}
          </button>
        </div>

        {submitted ? (
          <div className="py-8 space-y-4">
            <p className="type-h3 text-[var(--color-ink)]">
              Request noted for {selectedSlot}
            </p>
            <p className="type-body-s text-[var(--color-ink-muted)]">
              Thank you, {name}. A calendar confirmation and direct reply will follow at{' '}
              <span className="text-[var(--color-ink)] font-semibold">{email}</span>.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-2 inline-flex items-center justify-center bg-[var(--color-accent)] text-[var(--color-accent-ink)] type-body-xs-sb px-6 py-2.5 rounded-full hover:bg-[var(--color-accent-hover)] transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block type-body-xxs text-[var(--color-ink-muted)] mb-2">
                Preferred 30-min intro slot
              </label>
              <div className="grid grid-cols-2 gap-2">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`flex items-center justify-center px-3.5 py-2 type-body-xxs rounded-full border transition-colors ${
                      selectedSlot === slot
                        ? 'bg-[var(--color-accent)] text-[var(--color-accent-ink)] border-[var(--color-accent)]'
                        : 'bg-[var(--color-surface)] text-[var(--color-ink)] border-[var(--color-hairline)] hover:border-[var(--color-accent)]'
                    }`}
                  >
                    <span className="truncate">{slot}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="contact-name" className="block type-body-xxs text-[var(--color-ink-muted)] mb-1.5">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full px-3.5 py-2.5 type-body-xs bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-[8px] text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/70 focus:border-[var(--color-accent)] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block type-body-xxs text-[var(--color-ink-muted)] mb-1.5">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full px-3.5 py-2.5 type-body-xs bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-[8px] text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/70 focus:border-[var(--color-accent)] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-note" className="block type-body-xxs text-[var(--color-ink-muted)] mb-1.5">
                Project or role context
              </label>
              <textarea
                id="contact-note"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a brief note on your team, timeline, or design challenge."
                className="w-full px-3.5 py-2.5 type-body-xs bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-[8px] text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/70 focus:border-[var(--color-accent)] focus:outline-none resize-none"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={resetAndClose}
                className="px-5 py-2.5 rounded-full type-body-xs-sb text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface)] transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-[var(--color-accent)] text-[var(--color-accent-ink)] type-body-xs-sb rounded-full hover:bg-[var(--color-accent-hover)] transition-colors"
              >
                Request intro call
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
