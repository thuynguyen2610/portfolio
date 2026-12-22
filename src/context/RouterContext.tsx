import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { LightboxItem, PageRoute } from '../types/portfolio';

function parsePathToRoute(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') return { name: 'home' };
  if (clean === '/experiments') return { name: 'experiments' };
  if (clean === '/about') return { name: 'about' };
  if (clean === '/resume') return { name: 'resume' };
  if (clean === '/contact') return { name: 'contact' };
  if (clean.startsWith('/work/')) {
    const slug = clean.slice('/work/'.length);
    if (slug) return { name: 'case-study', slug };
  }
  return { name: 'home' };
}

export function routeToPath(route: PageRoute): string {
  switch (route.name) {
    case 'home':
      return '/';
    case 'experiments':
      return '/experiments';
    case 'about':
      return '/about';
    case 'resume':
      return '/resume';
    case 'contact':
      return '/contact';
    case 'case-study':
      return `/work/${route.slug}`;
  }
}

interface RouterContextValue {
  route: PageRoute;
  navigate: (path: string, options?: { scrollToId?: string }) => void;
  lightboxItems: LightboxItem[];
  lightboxIndex: number | null;
  openLightbox: (items: LightboxItem[], startIndex?: number) => void;
  closeLightbox: () => void;
  setLightboxIndex: (index: number) => void;
  contactOpen: boolean;
  openContact: () => void;
  closeContact: () => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<PageRoute>(() => parsePathToRoute(window.location.pathname));
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parsePathToRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((path: string, options?: { scrollToId?: string }) => {
    const targetPath = path || '/';
    const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
    const cleanTarget = targetPath.replace(/\/+$/, '') || '/';

    if (currentPath !== cleanTarget) {
      window.history.pushState({}, '', cleanTarget);
      setRoute(parsePathToRoute(cleanTarget));
    }

    if (options?.scrollToId) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(options.scrollToId!);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const openLightbox = useCallback((items: LightboxItem[], startIndex = 0) => {
    setLightboxItems(items);
    setLightboxIndex(startIndex);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const openContact = useCallback(() => {
    navigate('/contact');
  }, [navigate]);
  const closeContact = useCallback(() => setContactOpen(false), []);

  return (
    <RouterContext.Provider
      value={{
        route,
        navigate,
        lightboxItems,
        lightboxIndex,
        openLightbox,
        closeLightbox,
        setLightboxIndex,
        contactOpen,
        openContact,
        closeContact,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
};

export function usePortfolioRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('usePortfolioRouter must be used inside RouterProvider');
  }
  return ctx;
}
