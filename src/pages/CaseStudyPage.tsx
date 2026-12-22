import React, { useEffect, useMemo, useState } from 'react';
import { ImageIcon } from 'lucide-react';
import { ArtifactVisual } from '../components/ArtifactVisual';
import {
  CaseStudyPasswordGate,
  isCaseStudyUnlocked,
} from '../components/CaseStudyPasswordGate';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectShowcaseThumb } from '../components/ProjectShowcaseThumb';
import { Reveal } from '../components/Reveal';
import { usePortfolioRouter } from '../context/RouterContext';
import { CASE_STUDIES, getCaseStudyBySlug } from '../data/projects';
import { CaseStudyImageBlock, LightboxItem } from '../types/portfolio';

const SECTION_NAV = [
  { id: 'overview', label: 'Overview' },
  { id: 'why-it-mattered', label: 'Why It Mattered' },
  { id: 'where-we-started', label: 'Where we started' },
  { id: 'our-approach', label: 'Our Approach' },
  { id: 'the-design', label: 'The Design' },
  { id: 'outcomes', label: 'Outcomes' },
] as const;

const DESIGN_OPS_SECTION_NAV = [
  { id: 'overview', label: 'Overview' },
  { id: 'why-it-mattered', label: 'Scope & Collaboration' },
  { id: 'where-we-started', label: 'The Challenge' },
  { id: 'our-approach', label: 'The Approach' },
  { id: 'the-design', label: 'The Work' },
  { id: 'outcomes', label: 'Outcome & Takeaway' },
] as const;

interface CaseStudyPageProps {
  slug: string;
}

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({ slug }) => {
  const { navigate, openLightbox } = usePortfolioRouter();
  const project = getCaseStudyBySlug(slug) ?? CASE_STUDIES[0];
  const framerStory = project.framerStory;
  const sectionNav =
    project.slug === 'design-operations' ? DESIGN_OPS_SECTION_NAV : SECTION_NAV;

  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => isCaseStudyUnlocked(project.slug));
  const [activeSection, setActiveSection] = useState<string>('overview');

  useEffect(() => {
    setIsUnlocked(isCaseStudyUnlocked(project.slug));
    setActiveSection('overview');
  }, [project.slug]);

  useEffect(() => {
    if (!isUnlocked) return;
    const elements = sectionNav
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-96px 0px -55% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [project.slug, sectionNav, isUnlocked]);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const galleryItems: LightboxItem[] = useMemo(() => {
    const heroItem: LightboxItem = {
      id: `${project.id}-hero`,
      title: project.title,
      caption: project.summary,
      category: `${project.client} · ${project.year}`,
      showcaseSlug: project.slug,
    };

    if (project.framerStory) {
      const toLightboxItem = (img: CaseStudyImageBlock): LightboxItem => ({
        id: img.id,
        title: img.title,
        caption: img.caption,
        category: img.category,
        imageSrc: img.src,
        imageAlt: img.alt,
        videoSrc: img.videoSrc,
      });

      const storyImages: CaseStudyImageBlock[] = [
        project.framerStory.overview.image,
        project.framerStory.whyItMattered.image,
        project.framerStory.whereWeStarted.image,
        ...(project.framerStory.whereWeStarted.images ?? []),
        project.framerStory.ourApproach.image,
        ...project.framerStory.theDesign.blocks.flatMap((block) => block.images),
        project.framerStory.outcomesAndTakeaway.image,
      ].filter((img): img is CaseStudyImageBlock => Boolean(img && (img.src || img.videoSrc)));

      return [heroItem, ...storyImages.map(toLightboxItem)];
    }

    return [
      heroItem,
      {
        id: `${project.id}-diagnostic`,
        title: `${project.shortTitle} — Problem Diagnostic`,
        caption: project.problem.diagnosticCaption,
        category: 'Problem Analysis',
        artifactKey: project.problem.diagnosticArtifactKey,
      },
      ...project.ideation.wireframes.map((wf) => ({
        id: wf.id,
        title: wf.title,
        caption: wf.caption,
        category: 'Ideation & Wireframes',
        artifactKey: wf.artifactKey,
      })),
      ...project.designs.highlights.map((hl) => ({
        id: hl.id,
        title: hl.title,
        caption: hl.description,
        category: 'High-Fidelity Design',
        artifactKey: hl.artifactKey,
      })),
    ];
  }, [project]);

  const openById = (id: string) => {
    const idx = galleryItems.findIndex((item) => item.id === id);
    openLightbox(galleryItems, idx >= 0 ? idx : 0);
  };

  const renderStoryImage = (img: CaseStudyImageBlock | undefined, className = 'mt-8') => {
    if (!img) return null;
    if (img.videoSrc) {
      return (
        <figure className={className}>
          <div className="w-full border border-[var(--color-hairline)] bg-white rounded-[28px] overflow-hidden">
            <video
              src={img.videoSrc}
              controls
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-label={img.alt}
              className="w-full h-auto block bg-white"
            />
          </div>
          {img.caption && (
            <figcaption className="mt-3 type-body-xs text-[var(--color-ink-muted)]">
              {img.caption}
            </figcaption>
          )}
        </figure>
      );
    }
    if (!img.src) {
      return (
        <figure className={className}>
          <div className="w-full rounded-[28px] border border-dashed border-[var(--color-hairline)] bg-[var(--color-surface)] px-6 py-12 text-center flex flex-col items-center justify-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-[var(--color-surface-raised)] border border-[var(--color-hairline)] flex items-center justify-center text-[var(--color-ink-muted)]">
              <ImageIcon className="w-4 h-4" aria-hidden="true" />
            </div>
            <p className="type-body-xs-sb text-[var(--color-ink)]">{img.title}</p>
            <p className="type-body-xxs text-[var(--color-ink-muted)] max-w-[360px]">
              Upload this image to display it here.
            </p>
          </div>
          {img.caption && (
            <figcaption className="mt-3 type-body-xs text-[var(--color-ink-muted)]">
              {img.caption}
            </figcaption>
          )}
        </figure>
      );
    }
    return (
      <figure className={className}>
        <button
          type="button"
          onClick={() => openById(img.id)}
          className="group relative w-full block text-left border border-[var(--color-hairline)] hover:border-[var(--color-accent)] transition-colors bg-[var(--color-surface-raised)] rounded-[28px] overflow-hidden"
          aria-label={`Expand ${img.title}`}
        >
          <ImageWithFallback
            src={img.src}
            alt={img.alt}
            className="w-full h-auto block"
          />
        </button>
        {img.caption && (
          <figcaption className="mt-3 type-body-xs text-[var(--color-ink-muted)]">
            {img.caption}
          </figcaption>
        )}
      </figure>
    );
  };

  const otherStudies = useMemo(
    () => CASE_STUDIES.filter((c) => c.slug !== project.slug),
    [project.slug]
  );

  if (!isUnlocked) {
    return (
      <CaseStudyPasswordGate
        slug={project.slug}
        title={project.title}
        client={project.client}
        year={project.year}
        onUnlock={() => setIsUnlocked(true)}
      />
    );
  }

  return (
    <main className="overflow-x-clip">
      {/* Sticky Translucent Case-Study Navigation Bar */}
      <nav
        aria-label="Case study sections"
        className="sticky top-0 z-30 w-full bg-[var(--color-canvas)]/80 backdrop-blur-xl no-print"
      >
        <div className="max-w-[820px] mx-auto px-4 sm:px-6 md:px-10 py-3 flex items-center gap-2.5 sm:gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            aria-label="Back to Projects"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[var(--color-ink)] hover:text-[var(--color-accent-text)] hover:bg-[var(--color-pill-active)]/70 transition-colors shrink-0"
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
          </a>

          <span className="h-5 w-px bg-[var(--color-ink)]/12 shrink-0" aria-hidden="true" />

          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {sectionNav.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  aria-current={active ? 'location' : undefined}
                  className={`px-4 py-1.5 rounded-full type-body-xs-sb transition-all duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[var(--color-pill-active)] text-[var(--color-ink)] shadow-[0_1px_3px_rgba(4,17,31,0.08)]'
                      : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Case Study Hero & Metadata */}
      <section className="max-w-[820px] mx-auto px-6 md:px-10 pt-[40px] pb-[20px]">
        <div className="flex items-center gap-2 type-body-s text-[var(--color-ink)] tabular-nums">
          <span>{project.client}</span>
          <span aria-hidden="true">&middot;</span>
          <span>{project.year}</span>
        </div>

        <h1 className="mt-3 type-h1 text-[var(--color-ink)]">
          {project.title}
        </h1>

        <p className="mt-4 type-body-m text-[var(--color-ink-muted)] max-w-[660px]">
          {project.summary}
        </p>

        {/* Hero Showcase Visual */}
        <div className="mt-8">
          <button
            type="button"
            onClick={() => openById(`${project.id}-hero`)}
            className="group w-full block text-left rounded-[32px] focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-4"
            aria-label={`Expand ${project.title} product view`}
          >
            <ProjectShowcaseThumb slug={project.slug} />
          </button>
        </div>

        {/* Clean 2x2 / 4-Col Metadata Grid */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-6">
          <div>
            <p className="type-h4 text-[var(--color-ink)]">Role</p>
            <p className="mt-1 type-body-s text-[var(--color-ink-muted)]">{project.metadata.role}</p>
          </div>
          <div>
            <p className="type-h4 text-[var(--color-ink)]">Timeline</p>
            <p className="mt-1 type-body-s text-[var(--color-ink-muted)] tabular-nums">
              {project.metadata.timeline}
            </p>
          </div>
          <div>
            <p className="type-h4 text-[var(--color-ink)]">Team</p>
            <p className="mt-1 type-body-s text-[var(--color-ink-muted)]">{project.metadata.team}</p>
          </div>
          <div>
            <p className="type-h4 text-[var(--color-ink)]">Platform</p>
            <p className="mt-1 type-body-s text-[var(--color-ink-muted)]">{project.metadata.platform}</p>
          </div>
        </div>
      </section>

      <div className="max-w-[820px] mx-auto px-6 md:px-10">
        <div className="border-t border-[var(--color-hairline)]" />
      </div>

      {framerStory ? (
        <>
          {/* OVERVIEW */}
          <section
            id="overview"
            className="max-w-[820px] mx-auto px-6 md:px-10 py-[24px] scroll-mt-[72px]"
          >
            <Reveal>
              <p className="type-overline text-[var(--color-accent-text)]">
                {framerStory.overview.overline}
              </p>
              <h2 className="mt-2 type-h2 text-[var(--color-ink)]">
                {framerStory.overview.heading}
              </h2>

              <div className="mt-5 space-y-4">
                {framerStory.overview.paragraphs.map((p, idx) => (
                  <p key={idx} className="type-body-m text-[var(--color-ink-muted)]">
                    {p}
                  </p>
                ))}
              </div>

              {renderStoryImage(framerStory.overview.image)}
            </Reveal>
          </section>

          <div className="max-w-[820px] mx-auto px-6 md:px-10">
            <div className="border-t border-[var(--color-hairline)]" />
          </div>

          {/* WHY IT MATTERED */}
          <section
            id="why-it-mattered"
            className="max-w-[820px] mx-auto px-6 md:px-10 py-[24px] scroll-mt-[72px]"
          >
            <Reveal>
              <p className="type-overline text-[var(--color-accent-text)]">
                {framerStory.whyItMattered.overline}
              </p>
              <h2 className="mt-2 type-h2 text-[var(--color-ink)]">
                {framerStory.whyItMattered.heading}
              </h2>

              <div className="mt-5 space-y-4">
                {framerStory.whyItMattered.paragraphs.map((p, idx) => (
                  <p key={idx} className="type-body-m text-[var(--color-ink-muted)]">
                    {p}
                  </p>
                ))}
              </div>

              {framerStory.whyItMattered.keyResults.length > 0 && (
                <div className="mt-8 bg-[var(--color-surface-raised)] border border-[var(--color-hairline)] rounded-[24px] p-6">
                  <h3 className="type-h4 text-[var(--color-ink)] mb-3">
                    {framerStory.whyItMattered.keyResultsHeading}
                  </h3>
                  <ul className="space-y-2.5 type-body-s text-[var(--color-ink-muted)] list-disc pl-5">
                    {framerStory.whyItMattered.keyResults.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {renderStoryImage(framerStory.whyItMattered.image)}
            </Reveal>
          </section>

          <div className="max-w-[820px] mx-auto px-6 md:px-10">
            <div className="border-t border-[var(--color-hairline)]" />
          </div>

          {/* WHERE WE STARTED */}
          <section
            id="where-we-started"
            className="max-w-[820px] mx-auto px-6 md:px-10 py-[24px] scroll-mt-[72px]"
          >
            <Reveal>
              <p className="type-overline text-[var(--color-accent-text)]">
                {framerStory.whereWeStarted.overline}
              </p>
              <h2 className="mt-2 type-h2 text-[var(--color-ink)]">
                {framerStory.whereWeStarted.heading}
              </h2>

              <div className="mt-5 space-y-4">
                {framerStory.whereWeStarted.paragraphs.map((p, idx) => (
                  <p key={idx} className="type-body-m text-[var(--color-ink-muted)]">
                    {p}
                  </p>
                ))}
              </div>

              {renderStoryImage(framerStory.whereWeStarted.image)}

              {framerStory.whereWeStarted.images && framerStory.whereWeStarted.images.length > 0 && (
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {framerStory.whereWeStarted.images.map((img) => (
                    <React.Fragment key={img.id}>{renderStoryImage(img, '')}</React.Fragment>
                  ))}
                </div>
              )}

              {framerStory.whereWeStarted.challenges.length > 0 && (
                !framerStory.whereWeStarted.challengesHeading &&
                framerStory.whereWeStarted.challenges.length === 1 ? (
                  <div className="mt-8 space-y-2.5">
                    <p className="type-body-m font-bold text-[var(--color-ink)]">
                      {framerStory.whereWeStarted.challenges[0].title}
                    </p>
                    <p className="type-body-m text-[var(--color-ink-muted)]">
                      {framerStory.whereWeStarted.challenges[0].detail}
                    </p>
                  </div>
                ) : (
                  <div className="mt-9">
                    <h3 className="type-h4 text-[var(--color-ink)] mb-4">
                      {framerStory.whereWeStarted.challengesHeading}
                    </h3>
                    <div
                      className={`grid grid-cols-1 gap-4 ${
                        framerStory.whereWeStarted.challenges.length === 4
                          ? 'sm:grid-cols-2'
                          : 'sm:grid-cols-3'
                      }`}
                    >
                      {framerStory.whereWeStarted.challenges.map((ch) => (
                        <div
                          key={ch.title}
                          className="bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-[20px] p-5"
                        >
                          <h4 className="type-h4 text-[var(--color-ink)]">{ch.title}</h4>
                          <p className="mt-2 type-body-xs text-[var(--color-ink-muted)]">{ch.detail}</p>
                        </div>
                      ))}
                    </div>
                    {framerStory.whereWeStarted.challengesFooter && (
                      <p className="mt-5 type-body-m text-[var(--color-ink-muted)]">
                        {framerStory.whereWeStarted.challengesFooter}
                      </p>
                    )}
                  </div>
                )
              )}
            </Reveal>
          </section>

          <div className="max-w-[820px] mx-auto px-6 md:px-10">
            <div className="border-t border-[var(--color-hairline)]" />
          </div>

          {/* OUR APPROACH */}
          <section
            id="our-approach"
            className="max-w-[820px] mx-auto px-6 md:px-10 py-[24px] scroll-mt-[72px]"
          >
            <Reveal>
              <p className="type-overline text-[var(--color-accent-text)]">
                {framerStory.ourApproach.overline}
              </p>
              <h2 className="mt-2 type-h2 text-[var(--color-ink)]">
                {framerStory.ourApproach.heading}
              </h2>

              {framerStory.ourApproach.paragraphs && framerStory.ourApproach.paragraphs.length > 0 && (
                <div className="mt-5 space-y-4">
                  {framerStory.ourApproach.paragraphs.map((p, idx) => (
                    <p key={idx} className="type-body-m text-[var(--color-ink-muted)]">
                      {p}
                    </p>
                  ))}
                </div>
              )}

              {renderStoryImage(framerStory.ourApproach.image, 'mt-7')}

              {framerStory.ourApproach.pillars.length > 0 && (
                <div className="mt-7 grid grid-cols-1 gap-4">
                  {framerStory.ourApproach.pillars.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-[20px] p-6"
                    >
                      <h3 className="type-h4 text-[var(--color-ink)]">{pillar.title}</h3>
                      <p className="mt-2 type-body-s text-[var(--color-ink-muted)]">{pillar.detail}</p>
                    </div>
                  ))}
                </div>
              )}
            </Reveal>
          </section>

          <div className="max-w-[820px] mx-auto px-6 md:px-10">
            <div className="border-t border-[var(--color-hairline)]" />
          </div>

          {/* THE DESIGN */}
          <section
            id="the-design"
            className="max-w-[820px] mx-auto px-6 md:px-10 py-[24px] scroll-mt-[72px]"
          >
            <Reveal>
              <p className="type-overline text-[var(--color-accent-text)]">
                {framerStory.theDesign.overline}
              </p>
              <h2 className="mt-2 type-h2 text-[var(--color-ink)]">
                {framerStory.theDesign.heading}
              </h2>

              {framerStory.theDesign.introParagraphs &&
                framerStory.theDesign.introParagraphs.length > 0 && (
                  <div className="mt-5 space-y-4">
                    {framerStory.theDesign.introParagraphs.map((p, idx) => (
                      <p key={idx} className="type-body-m text-[var(--color-ink-muted)]">
                        {p}
                      </p>
                    ))}
                  </div>
                )}

              <div className="mt-8 space-y-12">
                {framerStory.theDesign.blocks.map((block, bIdx) => (
                  <div key={block.title || `block-${bIdx}`}>
                    {block.title && (
                      <h3 className="type-h3 text-[var(--color-ink)]">{block.title}</h3>
                    )}
                    {block.paragraphs.length > 0 && (
                      <div className={`${block.title ? 'mt-4' : ''} space-y-4`}>
                        {block.paragraphs.map((p, pIdx) => (
                          <p key={pIdx} className="type-body-m text-[var(--color-ink-muted)]">
                            {p}
                          </p>
                        ))}
                      </div>
                    )}

                    <div className="mt-6 space-y-6">
                      {block.images
                        .filter((img) => !img.compactPortrait)
                        .map((img) => (
                          <React.Fragment key={img.id}>{renderStoryImage(img, '')}</React.Fragment>
                        ))}
                    </div>

                    {block.images.some((img) => img.compactPortrait) && (
                      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 items-start">
                        {block.images
                          .filter((img) => img.compactPortrait)
                          .map((img) => (
                            <figure key={img.id} className="flex flex-col items-center text-center">
                              <button
                                type="button"
                                onClick={() => openById(img.id)}
                                className="group relative w-full max-w-[260px] block border border-[var(--color-hairline)] hover:border-[var(--color-accent)] transition-colors bg-white rounded-[24px] overflow-hidden p-2 shadow-[0_8px_24px_rgba(4,17,31,0.06)]"
                                aria-label={`Expand ${img.title}`}
                              >
                                <ImageWithFallback
                                  src={img.src ?? ''}
                                  alt={img.alt}
                                  className="w-full h-auto block rounded-[16px]"
                                />
                              </button>
                              {img.caption && (
                                <figcaption className="mt-3 type-body-xs text-[var(--color-ink-muted)] max-w-[240px]">
                                  {img.caption}
                                </figcaption>
                              )}
                            </figure>
                          ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Reveal>
          </section>

          <div className="max-w-[820px] mx-auto px-6 md:px-10">
            <div className="border-t border-[var(--color-hairline)]" />
          </div>

          {/* OUTCOMES AND TAKEAWAY */}
          <section
            id="outcomes"
            className="max-w-[820px] mx-auto px-6 md:px-10 py-[24px] scroll-mt-[72px]"
          >
            <Reveal>
              <p className="type-overline text-[var(--color-accent-text)]">
                {framerStory.outcomesAndTakeaway.overline}
              </p>
              <h2 className="mt-2 type-h2 text-[var(--color-ink)]">
                {framerStory.outcomesAndTakeaway.heading}
              </h2>

              <div className="mt-6 space-y-8">
                {framerStory.outcomesAndTakeaway.paragraphs &&
                framerStory.outcomesAndTakeaway.paragraphs.length > 0 ? (
                  <div className="space-y-4">
                    {framerStory.outcomesAndTakeaway.paragraphs.map((p, idx) => (
                      <p key={idx} className="type-body-m text-[var(--color-ink-muted)]">
                        {p}
                      </p>
                    ))}
                  </div>
                ) : (
                  <div>
                    <h3 className="type-h3 text-[var(--color-ink)]">
                      {framerStory.outcomesAndTakeaway.sharedFoundationTitle}
                    </h3>
                    <p className="mt-3 type-body-m text-[var(--color-ink-muted)]">
                      {framerStory.outcomesAndTakeaway.sharedFoundationParagraph}
                    </p>
                  </div>
                )}

                {framerStory.outcomesAndTakeaway.enablementPoints.length > 0 && (
                  <div className="bg-[var(--color-surface-raised)] border border-[var(--color-hairline)] rounded-[24px] p-6">
                    <h3 className="type-h4 text-[var(--color-ink)] mb-3">
                      {framerStory.outcomesAndTakeaway.enablementTitle}
                    </h3>
                    <ul className="space-y-2.5 type-body-s text-[var(--color-ink-muted)] list-disc pl-5">
                      {framerStory.outcomesAndTakeaway.enablementPoints.map((pt, idx) => (
                        <li key={idx}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <h3 className="type-h3 text-[var(--color-ink)]">
                    {framerStory.outcomesAndTakeaway.whatILearnedTitle}
                  </h3>
                  <div className="mt-3 space-y-4">
                    {framerStory.outcomesAndTakeaway.whatILearnedParagraphs.map((p, idx) => (
                      <p key={idx} className="type-body-m text-[var(--color-ink-muted)]">
                        {p}
                      </p>
                    ))}
                  </div>
                </div>

                {renderStoryImage(framerStory.outcomesAndTakeaway.image, '')}
              </div>
            </Reveal>
          </section>

          <div className="max-w-[820px] mx-auto px-6 md:px-10">
            <div className="border-t border-[var(--color-hairline)]" />
          </div>
        </>
      ) : (
        <>
          {/* OVERVIEW */}
          <section
            id="overview"
            className="max-w-[820px] mx-auto px-6 md:px-10 py-[24px] scroll-mt-[72px]"
          >
            <Reveal>
              <p className="type-overline text-[var(--color-accent-text)]">Overview</p>
              <h2 className="mt-2 type-h2 text-[var(--color-ink)]">
                Context &amp; Objectives
              </h2>

              <div className="mt-5 space-y-4">
                {project.overview.paragraphs.map((p, idx) => (
                  <p key={idx} className="type-body-m text-[var(--color-ink-muted)]">
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>
          </section>

          <div className="max-w-[820px] mx-auto px-6 md:px-10">
            <div className="border-t border-[var(--color-hairline)]" />
          </div>

          {/* WHY IT MATTERED */}
          <section
            id="why-it-mattered"
            className="max-w-[820px] mx-auto px-6 md:px-10 py-[24px] scroll-mt-[72px]"
          >
            <Reveal>
              <p className="type-overline text-[var(--color-accent-text)]">Why It Mattered</p>
              <h2 className="mt-2 type-h2 text-[var(--color-ink)]">
                Goals &amp; Measured Impact
              </h2>

              <div className="mt-5 space-y-4">
                <p className="type-body-m text-[var(--color-ink-muted)]">{project.problem.lead}</p>
              </div>

              <div className="mt-8 bg-[var(--color-surface-raised)] border border-[var(--color-hairline)] rounded-[24px] p-6">
                <h3 className="type-h4 text-[var(--color-ink)] mb-3">
                  Key Results ({project.overview.metricsNote})
                </h3>
                <ul className="space-y-2.5 type-body-s text-[var(--color-ink-muted)] list-disc pl-5">
                  {project.overview.metrics.map((metric) => (
                    <li key={metric.label}>
                      <span className="font-semibold text-[var(--color-ink)] tabular-nums">
                        {metric.value}
                      </span>{' '}
                      {metric.label} &mdash; {metric.context}
                    </li>
                  ))}
                  {project.overview.objectives.map((obj, idx) => (
                    <li key={`obj-${idx}`}>{obj}</li>
                  ))}
                </ul>
              </div>

              <figure className="mt-8">
                <button
                  type="button"
                  onClick={() => openById(`${project.id}-diagnostic`)}
                  className="group relative w-full block text-left border border-[var(--color-hairline)] hover:border-[var(--color-accent)] transition-colors bg-[var(--color-surface-raised)] rounded-[28px] overflow-hidden"
                  aria-label={`Expand ${project.shortTitle} diagnostic diagram`}
                >
                  <ArtifactVisual artifactKey={project.problem.diagnosticArtifactKey} />
                </button>
                {project.problem.diagnosticCaption && (
                  <figcaption className="mt-3 type-body-xs text-[var(--color-ink-muted)]">
                    {project.problem.diagnosticCaption}
                  </figcaption>
                )}
              </figure>
            </Reveal>
          </section>

          <div className="max-w-[820px] mx-auto px-6 md:px-10">
            <div className="border-t border-[var(--color-hairline)]" />
          </div>

          {/* WHERE WE STARTED */}
          <section
            id="where-we-started"
            className="max-w-[820px] mx-auto px-6 md:px-10 py-[24px] scroll-mt-[72px]"
          >
            <Reveal>
              <p className="type-overline text-[var(--color-accent-text)]">Where we started</p>
              <h2 className="mt-2 type-h2 text-[var(--color-ink)]">
                Workflow Friction &amp; Research
              </h2>

              <div className="mt-5 space-y-4">
                {project.problem.paragraphs.map((p, idx) => (
                  <p key={idx} className="type-body-m text-[var(--color-ink-muted)]">
                    {p}
                  </p>
                ))}
                <p className="type-body-m text-[var(--color-ink-muted)]">
                  {project.research.methodology} &middot; {project.research.sampleSummary}
                </p>
              </div>

              {project.ideation.wireframes[0] && (
                <figure className="mt-8">
                  <button
                    type="button"
                    onClick={() => openById(project.ideation.wireframes[0].id)}
                    className="group relative w-full block text-left border border-[var(--color-hairline)] hover:border-[var(--color-accent)] transition-colors bg-[var(--color-surface-raised)] rounded-[28px] overflow-hidden"
                    aria-label={`Expand ${project.ideation.wireframes[0].title}`}
                  >
                    <ArtifactVisual artifactKey={project.ideation.wireframes[0].artifactKey} />
                  </button>
                  {project.ideation.wireframes[0].caption && (
                    <figcaption className="mt-3 type-body-xs text-[var(--color-ink-muted)]">
                      {project.ideation.wireframes[0].caption}
                    </figcaption>
                  )}
                </figure>
              )}

              <div className="mt-9">
                <h3 className="type-h4 text-[var(--color-ink)] mb-4">Core Challenges</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {project.problem.challenges.map((ch) => (
                    <div
                      key={ch.title}
                      className="bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-[20px] p-5"
                    >
                      <h4 className="type-h4 text-[var(--color-ink)]">{ch.title}</h4>
                      <p className="mt-2 type-body-xs text-[var(--color-ink-muted)]">{ch.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </section>

          <div className="max-w-[820px] mx-auto px-6 md:px-10">
            <div className="border-t border-[var(--color-hairline)]" />
          </div>

          {/* OUR APPROACH */}
          <section
            id="our-approach"
            className="max-w-[820px] mx-auto px-6 md:px-10 py-[24px] scroll-mt-[72px]"
          >
            <Reveal>
              <p className="type-overline text-[var(--color-accent-text)]">Our Approach</p>
              <h2 className="mt-2 type-h2 text-[var(--color-ink)]">
                Research Insights &amp; Strategy
              </h2>

              <p className="mt-5 type-body-m text-[var(--color-ink-muted)]">
                {project.ideation.narrative}
              </p>

              {project.ideation.wireframes[1] && (
                <figure className="mt-7">
                  <button
                    type="button"
                    onClick={() => openById(project.ideation.wireframes[1].id)}
                    className="group relative w-full block text-left border border-[var(--color-hairline)] hover:border-[var(--color-accent)] transition-colors bg-[var(--color-surface-raised)] rounded-[28px] overflow-hidden"
                    aria-label={`Expand ${project.ideation.wireframes[1].title}`}
                  >
                    <ArtifactVisual artifactKey={project.ideation.wireframes[1].artifactKey} />
                  </button>
                  {project.ideation.wireframes[1].caption && (
                    <figcaption className="mt-3 type-body-xs text-[var(--color-ink-muted)]">
                      {project.ideation.wireframes[1].caption}
                    </figcaption>
                  )}
                </figure>
              )}

              <div className="mt-7 grid grid-cols-1 gap-4">
                {project.research.insights.map((insight) => (
                  <div
                    key={insight.index}
                    className="bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-[20px] p-6"
                  >
                    <h3 className="type-h4 text-[var(--color-ink)]">{insight.title}</h3>
                    <p className="mt-2 type-body-s text-[var(--color-ink-muted)]">
                      {insight.finding} {insight.implication}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </section>

          <div className="max-w-[820px] mx-auto px-6 md:px-10">
            <div className="border-t border-[var(--color-hairline)]" />
          </div>

          {/* THE DESIGN */}
          <section
            id="the-design"
            className="max-w-[820px] mx-auto px-6 md:px-10 py-[24px] scroll-mt-[72px]"
          >
            <Reveal>
              <p className="type-overline text-[var(--color-accent-text)]">The Design</p>
              <h2 className="mt-2 type-h2 text-[var(--color-ink)]">
                Final Interface &amp; System
              </h2>

              <p className="mt-5 type-body-m text-[var(--color-ink-muted)]">
                {project.designs.narrative}
              </p>

              <div className="mt-8 space-y-12">
                {project.designs.highlights.map((hl) => (
                  <div key={hl.id}>
                    <h3 className="type-h3 text-[var(--color-ink)]">{hl.title}</h3>
                    <p className="mt-4 type-body-m text-[var(--color-ink-muted)]">
                      {hl.description}
                    </p>

                    <figure className="mt-6">
                      <button
                        type="button"
                        onClick={() => openById(hl.id)}
                        className="group relative w-full block text-left border border-[var(--color-hairline)] hover:border-[var(--color-accent)] transition-colors bg-[var(--color-surface-raised)] rounded-[28px] overflow-hidden"
                        aria-label={`Expand ${hl.title}`}
                      >
                        <ArtifactVisual artifactKey={hl.artifactKey} />
                      </button>
                    </figure>
                  </div>
                ))}
              </div>
            </Reveal>
          </section>

          <div className="max-w-[820px] mx-auto px-6 md:px-10">
            <div className="border-t border-[var(--color-hairline)]" />
          </div>

          {/* OUTCOMES AND TAKEAWAY */}
          <section
            id="outcomes"
            className="max-w-[820px] mx-auto px-6 md:px-10 py-[24px] scroll-mt-[72px]"
          >
            <Reveal>
              <p className="type-overline text-[var(--color-accent-text)]">
                Outcomes and Takeaway
              </p>
              <h2 className="mt-2 type-h2 text-[var(--color-ink)]">
                Results &amp; Reflections
              </h2>

              <div className="mt-6 space-y-8">
                <div>
                  <h3 className="type-h3 text-[var(--color-ink)]">Before &amp; After Shift</h3>
                  <p className="mt-3 type-body-m text-[var(--color-ink-muted)]">
                    {project.designs.beforeAfter.beforeSummary}{' '}
                    {project.designs.beforeAfter.afterSummary}
                  </p>
                </div>

                <div className="bg-[var(--color-surface-raised)] border border-[var(--color-hairline)] rounded-[24px] p-6">
                  <h3 className="type-h4 text-[var(--color-ink)] mb-3">Key Outcomes</h3>
                  <ul className="space-y-2.5 type-body-s text-[var(--color-ink-muted)] list-disc pl-5">
                    {project.lessons.outcomes.map((out, idx) => (
                      <li key={idx}>{out}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="type-h3 text-[var(--color-ink)]">What I Learned</h3>
                  <div className="mt-3 space-y-4">
                    {project.lessons.learnings.map((l) => (
                      <p key={l.title} className="type-body-m text-[var(--color-ink-muted)]">
                        <span className="font-semibold text-[var(--color-ink)]">{l.title}:</span>{' '}
                        {l.reflection}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          <div className="max-w-[820px] mx-auto px-6 md:px-10">
            <div className="border-t border-[var(--color-hairline)]" />
          </div>
        </>
      )}

      {/* Next / Other Case Studies */}
      <section className="max-w-[820px] mx-auto px-6 md:px-10 pt-[20px] pb-0">
        <h2 className="type-h2 text-[var(--color-ink)] mb-6">Explore more</h2>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:gap-8">
          {otherStudies.map((study) => (
            <ProjectCard key={study.id} project={study} titleOnly compact />
          ))}
        </div>
      </section>
    </main>
  );
};
