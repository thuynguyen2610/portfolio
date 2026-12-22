import React, { useMemo, useState } from 'react';
import { ArtifactVisual } from '../components/ArtifactVisual';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { Reveal } from '../components/Reveal';
import { usePortfolioRouter } from '../context/RouterContext';
import { EXPERIMENTS } from '../data/experiments';
import { ExperimentItem, LightboxItem } from '../types/portfolio';

const CATEGORIES: Array<'All' | ExperimentItem['category']> = [
  'All',
  'Interface',
  'Typography',
  'Motion',
  'Systems',
];

export const ExperimentsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | ExperimentItem['category']>('All');
  const { openLightbox } = usePortfolioRouter();

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return EXPERIMENTS;
    return EXPERIMENTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      filtered.map((item) => ({
        id: item.id,
        title: item.title,
        caption: item.description,
        category: `${item.category} · ${item.year}`,
        imageSrc: item.imageSrc,
        imageAlt: item.imageAlt,
        artifactKey: item.artifactKey,
      })),
    [filtered]
  );

  return (
    <main className="max-w-[1160px] mx-auto px-6 md:px-10">
      {/* Page Header */}
      <section className="pt-[40px] pb-[20px]">
        <p className="type-overline text-[var(--color-ink-muted)] mb-3">
          Visual &amp; Interaction Lab
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[660px]">
            <h1 className="type-h1 text-[var(--color-ink)]">
              Experiments
            </h1>
            <p className="mt-4 type-body-m text-[var(--color-ink-muted)]">
              Uncommissioned UI studies, typographic grid explorations, motion timing tokens, and
              interaction concepts tested outside client constraints.
            </p>
          </div>

          {/* Functional Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter experiments by discipline"
            className="flex items-center gap-1 p-1 bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-full overflow-x-auto no-scrollbar shrink-0"
          >
            {CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 type-body-xs-sb rounded-full transition-colors whitespace-nowrap shrink-0 ${
                    selected
                      ? 'bg-[var(--color-accent)] text-[var(--color-accent-ink)]'
                      : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Visual Gallery Grid */}
      <section className="pt-[20px] pb-0">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {filtered.map((item, idx) => {
              const isWide = item.span === 'wide' && activeCategory === 'All';
              return (
                <article
                  key={item.id}
                  className={`group ${isWide ? 'md:col-span-8' : 'md:col-span-4'}`}
                >
                  <button
                    type="button"
                    onClick={() => openLightbox(lightboxItems, idx)}
                    className="w-full text-left block focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                  >
                    <div className="relative overflow-hidden bg-[var(--color-surface-raised)] border border-[var(--color-hairline)] group-hover:border-[var(--color-accent)] transition-colors rounded-[32px]">
                      {item.imageSrc ? (
                        <div className="aspect-[16/10] overflow-hidden bg-[var(--color-surface)] rounded-[32px]">
                          <ImageWithFallback
                            src={item.imageSrc}
                            alt={item.imageAlt || item.title}
                            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                          />
                        </div>
                      ) : item.artifactKey ? (
                        <div className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.01]">
                          <ArtifactVisual artifactKey={item.artifactKey} />
                        </div>
                      ) : null}
                    </div>

                    <div className="mt-4">
                      <div className="flex items-center gap-2 type-body-xxs text-[var(--color-ink-muted)] tabular-nums">
                        <span>{item.category}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span>{item.year}</span>
                      </div>
                      <h2 className="mt-1 type-h3 text-[var(--color-ink)] group-hover:text-[var(--color-accent-text)] transition-colors">
                        {item.title}
                      </h2>
                      <p className="mt-1.5 type-body-s text-[var(--color-ink-muted)]">
                        {item.description}
                      </p>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </Reveal>
      </section>
    </main>
  );
};
