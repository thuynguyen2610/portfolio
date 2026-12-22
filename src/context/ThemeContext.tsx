import React, { createContext, useContext, useEffect, useState } from 'react';

export type PaletteId = 'strawberry' | 'aqua' | 'coral' | 'periwinkle';

export interface PaletteOption {
  id: PaletteId;
  label: string;
  accent: string;
  soft: string;
}

export const PALETTE_OPTIONS: PaletteOption[] = [
  { id: 'strawberry', label: 'Strawberry', accent: '#F28F9D', soft: '#A8DCC8' },
  { id: 'aqua', label: 'Aqua', accent: '#007B8A', soft: '#BFF3F5' },
  { id: 'coral', label: 'Coral', accent: '#D9483B', soft: '#FFE0D6' },
  { id: 'periwinkle', label: 'Periwinkle', accent: '#4353FF', soft: '#E2E4FF' },
];

const STORAGE_KEY = 'thuy-portfolio-palette';

interface ThemeContextValue {
  palette: PaletteId;
  setPalette: (palette: PaletteId) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const isValidPalette = (val: string | null): val is PaletteId =>
  val === 'strawberry' || val === 'aqua' || val === 'coral' || val === 'periwinkle';

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [palette, setPaletteState] = useState<PaletteId>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'mint') return 'strawberry';
      return isValidPalette(saved) ? saved : 'strawberry';
    } catch {
      return 'strawberry';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', palette);
    try {
      window.localStorage.setItem(STORAGE_KEY, palette);
    } catch {
      // Ignore storage failures
    }
  }, [palette]);

  const setPalette = (next: PaletteId) => {
    setPaletteState(next);
  };

  return (
    <ThemeContext.Provider value={{ palette, setPalette }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const usePaletteTheme = (): ThemeContextValue => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('usePaletteTheme must be used inside ThemeProvider');
  }
  return ctx;
};
