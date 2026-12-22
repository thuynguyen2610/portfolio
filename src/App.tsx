import React, { useEffect } from 'react';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { Navigation } from './components/Navigation';
import { PaletteSwitcher } from './components/PaletteSwitcher';
import { RouterProvider, usePortfolioRouter } from './context/RouterContext';
import { ThemeProvider } from './context/ThemeContext';
import { getCaseStudyBySlug } from './data/projects';
import { AboutPage } from './pages/AboutPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { ContactPage } from './pages/ContactPage';
import { ExperimentsPage } from './pages/ExperimentsPage';
import { HomePage } from './pages/HomePage';
import { ResumePage } from './pages/ResumePage';

const PortfolioShell: React.FC = () => {
  const { route } = usePortfolioRouter();

  useEffect(() => {
    switch (route.name) {
      case 'home':
        document.title = 'Thuy Nguyen — Senior UX & Product Designer';
        break;
      case 'experiments':
        document.title = 'Experiments — Thuy Nguyen';
        break;
      case 'about':
        document.title = 'About — Thuy Nguyen';
        break;
      case 'resume':
        document.title = 'Resume — Thuy Nguyen';
        break;
      case 'contact':
        document.title = 'Contact — Thuy Nguyen';
        break;
      case 'case-study': {
        const study = getCaseStudyBySlug(route.slug);
        document.title = study ? `${study.shortTitle} — Thuy Nguyen` : 'Case Study — Thuy Nguyen';
        break;
      }
    }
  }, [route]);

  const renderPage = () => {
    switch (route.name) {
      case 'home':
        return <HomePage />;
      case 'experiments':
        return <ExperimentsPage />;
      case 'about':
        return <AboutPage />;
      case 'resume':
        return <ResumePage />;
      case 'contact':
        return <ContactPage />;
      case 'case-study':
        return <CaseStudyPage slug={route.slug} />;
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] md:h-[480px] header-ambient-gradient no-print"
      />
      {route.name !== 'case-study' && <Navigation />}
      <div className="relative z-10 flex-1">{renderPage()}</div>
      <Footer />
      <PaletteSwitcher />
      <LightboxModal />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <PortfolioShell />
      </RouterProvider>
    </ThemeProvider>
  );
}
