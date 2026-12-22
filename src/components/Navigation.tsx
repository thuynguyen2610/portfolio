import React from 'react';
import { usePortfolioRouter } from '../context/RouterContext';
import { DESIGNER_PROFILE } from '../data/profile';

interface NavLinkItem {
  label: string;
  path: string;
  match: (routeName: string) => boolean;
}

const NAV_LINKS: NavLinkItem[] = [
  {
    label: 'Work',
    path: '/',
    match: (name) => name === 'home' || name === 'case-study',
  },
  {
    label: 'About',
    path: '/about',
    match: (name) => name === 'about',
  },
  {
    label: 'Resume',
    path: '/resume',
    match: (name) => name === 'resume',
  },
];

export const Navigation: React.FC = () => {
  const { route, navigate } = usePortfolioRouter();

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <header className="relative z-20 w-full bg-transparent no-print">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 md:px-10 pt-6 pb-0 flex items-center justify-between gap-3 md:grid md:grid-cols-[1fr_auto_1fr]">
        {/* Left: Brand logo aligned on the same horizontal row as nav */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          aria-label={`${DESIGNER_PROFILE.name} — Home`}
          className="justify-self-start inline-flex items-center shrink-0 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-4 rounded-md"
        >
          <img
            src="/assets/about/tn-logo.png"
            alt={`${DESIGNER_PROFILE.name} logo`}
            referrerPolicy="no-referrer"
            className="h-7 sm:h-8 md:h-9 w-auto object-contain"
          />
        </a>

        {/* Center: Floating Segmented Pill Navigation */}
        <nav
          aria-label="Primary navigation"
          className="justify-self-center inline-flex items-center gap-1.5 sm:gap-2 p-1 bg-[var(--color-canvas)]/80 backdrop-blur-md rounded-full max-w-full overflow-x-auto no-scrollbar"
        >
          {NAV_LINKS.map((item) => {
            const isActive = item.match(route.name);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-full type-body-xs-sb transition-all duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[var(--color-pill-active)] text-[var(--color-ink)] shadow-[0_1px_2px_rgba(4,17,31,0.06)]'
                    : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right spacer to keep nav centered on md+ */}
        <div className="hidden md:block" aria-hidden="true" />
      </div>
    </header>
  );
};
