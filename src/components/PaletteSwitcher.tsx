import React from 'react';
import { PALETTE_OPTIONS, usePaletteTheme } from '../context/ThemeContext';

export const PaletteSwitcher: React.FC = () => {
  const { palette, setPalette } = usePaletteTheme();

  return (
    <aside
      aria-label="Color palette selector"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 max-w-[calc(100vw-2rem)] no-print"
    >
      <div
        role="group"
        aria-label="Choose color palette"
        className="inline-flex items-center gap-1 p-1 bg-[var(--color-card)]/85 backdrop-blur-xl rounded-full shadow-[0_10px_30px_rgba(4,17,31,0.1)] ring-1 ring-[var(--color-ink)]/[0.08] overflow-x-auto no-scrollbar"
      >
        {PALETTE_OPTIONS.map((opt) => {
          const active = palette === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setPalette(opt.id)}
              aria-pressed={active}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full type-body-xxs transition-all duration-150 whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-[var(--color-ink)] text-white shadow-xs'
                  : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-ink)]/[0.04]'
              }`}
            >
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-full shrink-0 ring-1 ring-inset ring-black/10"
                style={{
                  background: `linear-gradient(135deg, ${opt.accent} 0%, ${opt.soft} 100%)`,
                }}
              />
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
};
