import React, { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { usePortfolioRouter } from '../context/RouterContext';
import { DESIGNER_PROFILE } from '../data/profile';

export const ContactPage: React.FC = () => {
  const { navigate } = usePortfolioRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [openedMail, setOpenedMail] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const copyText = async (text: string, onSuccess: () => void) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    onSuccess();
  };

  const buildEmailBody = () => {
    const lines = [message.trim()];
    if (name.trim() || email.trim()) {
      lines.push('');
      lines.push('---');
      if (name.trim()) lines.push(`From: ${name.trim()}`);
      if (email.trim()) lines.push(`Reply-to: ${email.trim()}`);
    }
    return lines.join('\n');
  };

  const handleCopyEmail = () => {
    copyText(DESIGNER_PROFILE.email, () => {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    });
  };

  const handleCopyMessage = () => {
    const finalSubject = subject.trim() || 'Hello from your portfolio';
    const fullText = `To: ${DESIGNER_PROFILE.email}\nSubject: ${finalSubject}\n\n${buildEmailBody()}`;
    copyText(fullText, () => {
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2200);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and message.');
      return;
    }

    setError('');
    const finalSubject = subject.trim() || `Message from ${name.trim()}`;
    const body = buildEmailBody();
    const mailtoUrl = `mailto:${DESIGNER_PROFILE.email}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(body)}`;

    setOpenedMail(true);
    window.location.href = mailtoUrl;
  };

  return (
    <main className="max-w-[920px] mx-auto px-6 md:px-10">
      <section className="pt-[40px] pb-[28px] border-b border-[var(--color-hairline)]">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
          className="inline-flex items-center gap-2 py-1 type-body-xs-sb text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors"
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4"
            aria-hidden="true"
          >
            <path d="M15.5 10H4.5" />
            <path d="M9.5 5L4.5 10L9.5 15" />
          </svg>
          <span>Back to Projects</span>
        </a>

        <h1 className="mt-5 type-h1 text-[var(--color-ink)]">Let&apos;s chat</h1>
        <p className="mt-3 type-body-m text-[var(--color-ink-muted)] max-w-[560px]">
          Write a message below to open an email draft addressed directly to me, or copy my email
          address to reach out from your preferred mail app.
        </p>
      </section>

      <section className="py-[32px] grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
        {/* Left column: Direct contact */}
        <div className="md:col-span-4 space-y-6">
          <div>
            <h2 className="type-h4 text-[var(--color-ink)]">Email</h2>
            <p className="mt-1.5 type-body-s text-[var(--color-ink-muted)] break-all">
              {DESIGNER_PROFILE.email}
            </p>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-secondary-bg)] hover:bg-[var(--color-secondary-bg-hover)] text-[var(--color-ink)] type-body-xs-sb transition-colors"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copied email</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>

          <div className="pt-4 border-t border-[var(--color-hairline)]">
            <h2 className="type-h4 text-[var(--color-ink)]">LinkedIn</h2>
            <a
              href="https://linkedin.com/in/thuynm2610"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-block type-body-s text-[var(--color-accent-text)] underline underline-offset-4 hover:opacity-80 transition-opacity"
            >
              linkedin.com/in/thuynm2610
            </a>
          </div>
        </div>

        {/* Right column: Email composer */}
        <div className="md:col-span-8">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[24px] bg-[var(--color-surface)] border border-[var(--color-hairline)] p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-page-name"
                  className="block type-body-xs-sb text-[var(--color-ink)] mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-page-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Your name"
                  className="w-full min-h-[44px] px-4 py-2.5 type-body-s bg-[var(--color-canvas)] border border-[var(--color-hairline)] rounded-[12px] text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/70 focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-page-email"
                  className="block type-body-xs-sb text-[var(--color-ink)] mb-2"
                >
                  Your email
                </label>
                <input
                  id="contact-page-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="you@company.com"
                  className="w-full min-h-[44px] px-4 py-2.5 type-body-s bg-[var(--color-canvas)] border border-[var(--color-hairline)] rounded-[12px] text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/70 focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 focus:outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-page-subject"
                className="block type-body-xs-sb text-[var(--color-ink)] mb-2"
              >
                Subject <span className="font-normal text-[var(--color-ink-muted)]">(optional)</span>
              </label>
              <input
                id="contact-page-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Role, project, or just saying hello"
                className="w-full min-h-[44px] px-4 py-2.5 type-body-s bg-[var(--color-canvas)] border border-[var(--color-hairline)] rounded-[12px] text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/70 focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 focus:outline-none transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="contact-page-message"
                className="block type-body-xs-sb text-[var(--color-ink)] mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-page-message"
                rows={5}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Tell me a bit about what you'd like to chat about."
                className="w-full px-4 py-3 type-body-s bg-[var(--color-canvas)] border border-[var(--color-hairline)] rounded-[12px] text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/70 focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 focus:outline-none transition-all resize-y"
              />
            </div>

            {error && (
              <p role="alert" className="type-body-xs text-red-600">
                {error}
              </p>
            )}

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-[var(--color-accent)] text-[var(--color-accent-ink)] type-body-xs-sb px-6 py-2.5 rounded-full hover:bg-[var(--color-accent-hover)] active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Send email</span>
              </button>

              {message.trim() && (
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-[var(--color-secondary-bg)] text-[var(--color-ink)] type-body-xs-sb px-5 py-2.5 rounded-full hover:bg-[var(--color-secondary-bg-hover)] transition-colors whitespace-nowrap"
                >
                  {copiedMessage ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Copied message</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy message</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {openedMail && (
              <p className="type-body-xs text-[var(--color-ink-muted)]">
                Your mail app should open with this draft addressed to{' '}
                <span className="text-[var(--color-ink)]">{DESIGNER_PROFILE.email}</span>. If it
                doesn&apos;t, click <strong>Copy message</strong> and paste it into your email app.
              </p>
            )}
          </form>
        </div>
      </section>
    </main>
  );
};
