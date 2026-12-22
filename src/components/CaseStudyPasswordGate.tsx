import React, { useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { usePortfolioRouter } from '../context/RouterContext';

const PROTECTED_HASHES: Record<string, string> = {
  'enterprise-design-system':
    '7d421742e8220be4fd61698494619a5f3c29fe9bd945bd1446ba4c2213efbd60',
  'platform-experience':
    '7d421742e8220be4fd61698494619a5f3c29fe9bd945bd1446ba4c2213efbd60',
  'ai-assistant-financial-planning':
    '7d421742e8220be4fd61698494619a5f3c29fe9bd945bd1446ba4c2213efbd60',
};

export function isCaseStudyProtected(slug: string): boolean {
  return slug in PROTECTED_HASHES;
}

export function getUnlockStorageKey(slug: string): string {
  return `portfolio_case_study_unlocked_${slug}`;
}

export function isCaseStudyUnlocked(slug: string): boolean {
  if (!isCaseStudyProtected(slug)) return true;
  try {
    return window.sessionStorage.getItem(getUnlockStorageKey(slug)) === '1';
  } catch {
    return false;
  }
}

async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

interface CaseStudyPasswordGateProps {
  slug: string;
  title: string;
  client: string;
  year: string;
  onUnlock: () => void;
}

export const CaseStudyPasswordGate: React.FC<CaseStudyPasswordGateProps> = ({
  slug,
  title,
  client,
  year,
  onUnlock,
}) => {
  const { navigate } = usePortfolioRouter();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const expectedHash = PROTECTED_HASHES[slug];
    if (!expectedHash) {
      onUnlock();
      return;
    }

    if (!password) {
      setError('Please enter the password.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const digest = await sha256Hex(password);
      if (digest === expectedHash) {
        try {
          window.sessionStorage.setItem(getUnlockStorageKey(slug), '1');
        } catch {
          // Ignore storage errors (e.g., restricted browser contexts)
        }
        onUnlock();
      } else {
        setError('Incorrect password. Please try again.');
      }
    } catch {
      setError('Unable to verify password in this browser.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-[70vh] flex flex-col">
      <div className="max-w-[820px] w-full mx-auto px-4 sm:px-6 md:px-10 py-3">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
          className="inline-flex items-center gap-2 py-2 px-1 type-body-xs-sb text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors"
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
      </div>

      <section className="flex-1 flex items-center justify-center px-6 py-12 md:py-16">
        <div className="w-full max-w-[460px] rounded-[28px] bg-[var(--color-surface)] border border-[var(--color-hairline)] p-8 sm:p-10 shadow-[0_18px_50px_rgba(4,17,31,0.06)]">
          <div className="w-11 h-11 rounded-full bg-[var(--color-secondary-bg)] flex items-center justify-center text-[var(--color-accent-text)]">
            <Lock className="w-5 h-5" aria-hidden="true" />
          </div>

          <p className="mt-5 type-body-xxs text-[var(--color-ink-muted)] tabular-nums">
            {client} &middot; {year}
          </p>
          <h1 className="mt-1.5 type-h2-sm text-[var(--color-ink)]">{title}</h1>
          <p className="mt-2.5 type-body-s text-[var(--color-ink-muted)]">
            This case study is password protected. Enter the password to view the full story.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label
                htmlFor="case-study-password"
                className="block type-body-xs-sb text-[var(--color-ink)] mb-2"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="case-study-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  autoComplete="off"
                  autoFocus
                  placeholder="Enter password"
                  aria-invalid={error ? 'true' : 'false'}
                  aria-describedby={error ? 'case-study-password-error' : undefined}
                  className="w-full min-h-[46px] rounded-full bg-[var(--color-canvas)] border border-[var(--color-hairline)] pl-4 pr-11 type-body-s text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/70 focus:outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Eye className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {error && (
                <p
                  id="case-study-password-error"
                  role="alert"
                  className="mt-2 type-body-xs text-red-600"
                >
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center min-h-[46px] bg-[var(--color-accent)] text-[var(--color-accent-ink)] type-body-xs-sb px-6 py-2.5 rounded-full hover:bg-[var(--color-accent-hover)] active:scale-[0.99] transition-all disabled:opacity-60"
            >
              {submitting ? 'Checking…' : 'Unlock Case Study'}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};
