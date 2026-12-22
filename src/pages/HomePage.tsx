import React from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { usePortfolioRouter } from '../context/RouterContext';
import { DESIGNER_PROFILE } from '../data/profile';
import { CASE_STUDIES } from '../data/projects';

export const HomePage: React.FC = () => {
  const { navigate } = usePortfolioRouter();

  return (
    <main>
      {/* Editorial Hero matching reference layout */}
      <section className="max-w-[1160px] mx-auto px-6 md:px-10 pt-[40px] pb-[20px]">
        <div className="max-w-[540px]">
          <h1 className="type-h1 text-[var(--color-ink)]">
            {DESIGNER_PROFILE.name}
          </h1>

          <div className="mt-4 space-y-4 type-body-m text-[var(--color-ink-muted)]">
            <p>Hi, I&apos;m Thuy, a senior UX &amp; product designer.</p>
            <p>
              I work on complex enterprise products and turn operational problems into calm,
              scalable digital solutions.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="/work/enterprise-design-system"
              onClick={(e) => {
                e.preventDefault();
                navigate('/work/enterprise-design-system');
              }}
              className="inline-flex items-center justify-center min-h-[42px] bg-[var(--color-accent)] text-[var(--color-accent-ink)] type-body-xs-sb px-5 py-2.5 rounded-full hover:bg-[var(--color-accent-hover)] active:scale-[0.98] transition-all duration-150 whitespace-nowrap"
            >
              My latest work
            </a>

            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact');
              }}
              className="inline-flex items-center justify-center min-h-[42px] bg-[var(--color-secondary-bg)] backdrop-blur-md text-[var(--color-ink)] type-body-xs-sb px-5 py-2.5 rounded-full hover:bg-[var(--color-secondary-bg-hover)] active:scale-[0.98] transition-all duration-150 whitespace-nowrap"
            >
              Let&apos;s chat
            </a>
          </div>
        </div>
      </section>

      {/* Project Showcase Gallery */}
      <section
        id="projects"
        aria-label="Selected Works"
        className="max-w-[1160px] mx-auto px-6 md:px-10 pt-[20px] pb-0 scroll-mt-6"
      >
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 md:gap-x-10 gap-y-11 md:gap-y-14">
            {CASE_STUDIES.map((project, index) => (
              <div
                key={project.id}
                className="stagger-item"
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <ProjectCard project={project} titleOnly />
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </main>
  );
};
