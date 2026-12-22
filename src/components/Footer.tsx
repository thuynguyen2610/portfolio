import React, { useState } from 'react';
import { usePortfolioRouter } from '../context/RouterContext';
import { DESIGNER_PROFILE } from '../data/profile';

export const Footer: React.FC = () => {
  const { navigate } = usePortfolioRouter();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DESIGNER_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = DESIGNER_PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <footer className="w-full bg-[var(--color-canvas)] mt-0 no-print">
      <div className="max-w-[1160px] mx-auto px-6 md:px-10 pt-[40px] pb-16 md:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-start">
          {/* Left column: Avatar lockup, short bio & quiet credit */}
          <div className="md:col-span-6 space-y-4">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="inline-flex items-center gap-3 group"
            >
              <img
                src="/assets/about/tn-logo.png"
                alt={`${DESIGNER_PROFILE.name} logo`}
                referrerPolicy="no-referrer"
                className="h-6 w-auto object-contain shrink-0 transition-opacity group-hover:opacity-80"
              />
              <span className="type-h4 text-[var(--color-ink)] group-hover:text-[var(--color-accent-text)] transition-colors">
                {DESIGNER_PROFILE.name}
              </span>
            </a>

            <p className="pt-1 type-body-xxs text-[var(--color-ink-muted)]">
              &copy; {new Date().getFullYear()} {DESIGNER_PROFILE.name}
            </p>
          </div>

          {/* Middle column: Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="type-body-xxs text-[var(--color-ink)]">Links</p>
            <ul className="space-y-2.5 type-body-xs">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleNav(e, '/')}
                  className="text-[var(--color-ink-muted)] hover:text-[var(--color-accent-text)] transition-colors"
                >
                  Work
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleNav(e, '/about')}
                  className="text-[var(--color-ink-muted)] hover:text-[var(--color-accent-text)] transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/resume"
                  onClick={(e) => handleNav(e, '/resume')}
                  className="text-[var(--color-ink-muted)] hover:text-[var(--color-accent-text)] transition-colors"
                >
                  Resume
                </a>
              </li>
            </ul>
          </div>

          {/* Right column: Contact */}
          <div className="md:col-span-3 space-y-3">
            <p className="type-body-xxs text-[var(--color-ink)]">Contact</p>
            <ul className="space-y-2.5 type-body-xs">
              <li>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="text-left text-[var(--color-ink-muted)] hover:text-[var(--color-accent-text)] transition-colors"
                >
                  {copied ? 'Copied!' : DESIGNER_PROFILE.email}
                </button>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/thuynm2610"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-ink-muted)] hover:text-[var(--color-accent-text)] transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};
