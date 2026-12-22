import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { Reveal } from '../components/Reveal';
import { usePortfolioRouter } from '../context/RouterContext';
import { ABOUT_PAGE_DATA } from '../data/profile';
import { LightboxItem } from '../types/portfolio';

export const AboutPage: React.FC = () => {
  const { navigate, openLightbox } = usePortfolioRouter();
  const slides = ABOUT_PAGE_DATA.portraitSlides;
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused, slides.length]);

  const galleryItems: LightboxItem[] = useMemo(
    () => [
      ...ABOUT_PAGE_DATA.portraitSlides.map((slide) => ({
        id: slide.id,
        title: slide.description,
        caption: ABOUT_PAGE_DATA.headline,
        category: 'About',
        imageSrc: slide.src,
        imageAlt: slide.alt,
      })),
      ...ABOUT_PAGE_DATA.interestsItems.map((item) => ({
        id: item.id,
        title: item.label,
        caption: `${ABOUT_PAGE_DATA.interestsHeading.lead} ${ABOUT_PAGE_DATA.interestsHeading.muted}`,
        category: "What I'm into",
        imageSrc: item.imageSrc,
        imageAlt: item.alt,
      })),
      ...ABOUT_PAGE_DATA.books.map((book) => ({
        id: book.id,
        title: book.title,
        caption: `By ${book.author}`,
        category: 'Books I keep coming back to',
        imageSrc: book.coverSrc,
        imageAlt: book.alt,
      })),
    ],
    []
  );

  const openById = (id: string) => {
    const idx = galleryItems.findIndex((item) => item.id === id);
    openLightbox(galleryItems, idx >= 0 ? idx : 0);
  };

  const currentSlide = slides[activeSlide] ?? slides[0];

  const handlePrevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <main className="max-w-[1160px] mx-auto px-6 md:px-10">
      {/* Top About Split: Portrait Carousel + Story */}
      <section className="pt-[40px] pb-[44px] md:pb-[56px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Portrait Carousel & Description */}
          <div
            className="lg:col-span-5"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="group relative rounded-[24px] sm:rounded-[32px] overflow-hidden bg-[var(--color-surface)] border border-[var(--color-hairline)] hover:border-[var(--color-accent)] transition-colors">
              <button
                type="button"
                onClick={() => openById(currentSlide.id)}
                aria-label={`Expand portrait — ${currentSlide.description}`}
                className="block w-full text-left focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-4"
              >
                <div className="aspect-[4275/4160] w-full overflow-hidden">
                  <div
                    className="flex w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ transform: `translateX(-${activeSlide * 100}%)` }}
                  >
                    {slides.map((slide) => (
                      <div key={slide.id} className="w-full h-full shrink-0">
                        <ImageWithFallback
                          src={slide.src}
                          alt={slide.alt}
                          className={`w-full h-full object-cover ${slide.objectPosition}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </button>

              {/* Prev / Next Controls */}
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/25 hover:bg-black/45 backdrop-blur-md text-white inline-flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/25 hover:bg-black/45 backdrop-blur-md text-white inline-flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>

              {/* Bottom Frosted Dot Navigation matching Framer */}
              <div
                role="tablist"
                aria-label="About photo carousel"
                className="absolute bottom-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] bg-white/20 backdrop-blur-xl"
              >
                {slides.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Photo ${idx + 1}: ${slide.description}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveSlide(idx);
                      }}
                      className={`h-2 rounded-[5px] transition-all duration-300 ${
                        isActive
                          ? 'w-4 bg-[#FAFAFA]'
                          : 'w-2 bg-[#DADAE6]/60 hover:bg-[#FAFAFA]/80'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <p
              key={currentSlide.id}
              className="mt-3 type-body-xs text-[var(--color-ink-muted)] transition-opacity duration-300"
            >
              {currentSlide.description}
            </p>
          </div>

          {/* Right: Editorial Bio */}
          <div className="lg:col-span-7 flex flex-col justify-start">
            <h1 className="type-h2 text-[var(--color-ink)]">
              {ABOUT_PAGE_DATA.headline}
            </h1>

            <div className="mt-6 space-y-4 type-body-m text-[var(--color-ink-muted)]">
              {ABOUT_PAGE_DATA.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/contact');
                }}
                className="inline-flex items-center justify-center min-h-[44px] bg-[var(--color-accent)] text-[var(--color-accent-ink)] type-body-xs-sb px-6 py-2.5 rounded-full hover:bg-[var(--color-accent-hover)] active:scale-[0.98] transition-all duration-150 whitespace-nowrap"
              >
                Let&apos;s chat
              </a>

              <a
                href="/resume"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/resume');
                }}
                className="inline-flex items-center justify-center min-h-[44px] bg-[var(--color-secondary-bg)] text-[var(--color-ink)] type-body-xs-sb px-6 py-2.5 rounded-full hover:bg-[var(--color-secondary-bg-hover)] active:scale-[0.98] transition-all duration-150 whitespace-nowrap"
              >
                View Resume
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* What I'm into Section */}
      <section className="py-[44px] md:py-[56px] border-t border-[var(--color-hairline)]">
        <Reveal>
          <h2 className="type-h2 leading-[1.2]">
            <span className="text-[var(--color-ink)]">
              {ABOUT_PAGE_DATA.interestsHeading.lead}{' '}
            </span>
            <span className="text-[var(--color-ink-muted)]">
              {ABOUT_PAGE_DATA.interestsHeading.muted}
            </span>
          </h2>

          <div className="mt-8 flex flex-wrap gap-3 sm:gap-3.5 max-w-[920px]">
            {ABOUT_PAGE_DATA.interestsItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openById(item.id)}
                style={{ transitionDelay: `${idx * 45}ms` }}
                className="stagger-item group inline-flex items-center gap-3 sm:gap-3.5 rounded-[14px] bg-[var(--color-surface)] border border-[var(--color-hairline)] hover:border-[var(--color-accent)] p-1.5 sm:p-2 pr-4 sm:pr-5 transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-2"
              >
                <div className="w-[56px] h-[42px] sm:w-[68px] sm:h-[48px] rounded-[8px] overflow-hidden shrink-0 bg-[var(--color-bg)]">
                  <ImageWithFallback
                    src={item.imageSrc}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </div>
                <span className="text-[15px] sm:text-[16px] font-medium text-[var(--color-ink)] whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Values Section */}
      <section className="py-[44px] md:py-[56px] border-t border-[var(--color-hairline)]">
        <Reveal>
          <h2 className="type-h2 leading-[1.2]">
            <span className="block text-[var(--color-ink)]">
              {ABOUT_PAGE_DATA.valuesHeading.lead}
            </span>
            <span className="block text-[var(--color-ink-muted)]">
              {ABOUT_PAGE_DATA.valuesHeading.muted}
            </span>
          </h2>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-4">
            {ABOUT_PAGE_DATA.values.map((val, idx) => (
              <article
                key={val.title}
                style={{ transitionDelay: `${idx * 60}ms` }}
                className="stagger-item bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-[20px] p-5 md:p-6 flex flex-col gap-3"
              >
                <h3 className="type-h3 text-[var(--color-ink)]">{val.title}</h3>
                <p className="type-body-s text-[var(--color-ink-muted)]">{val.description}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Books Section */}
      <section className="pt-[44px] md:pt-[56px] pb-[56px] border-t border-b border-[var(--color-hairline)]">
        <Reveal>
          <h2 className="type-h2 leading-[1.2]">
            <span className="block text-[var(--color-ink)]">
              {ABOUT_PAGE_DATA.booksHeading.lead}
            </span>
            <span className="block text-[var(--color-ink-muted)]">
              {ABOUT_PAGE_DATA.booksHeading.muted}
            </span>
          </h2>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">
            {ABOUT_PAGE_DATA.books.map((book, idx) => (
              <button
                key={book.id}
                type="button"
                onClick={() => openById(book.id)}
                style={{ transitionDelay: `${idx * 60}ms` }}
                aria-label={`${book.title} by ${book.author}`}
                className="stagger-item group block w-full text-left focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-4 rounded-[21px]"
              >
                <div className="aspect-[11/15] w-full rounded-[21px] overflow-hidden bg-[var(--color-surface)] ring-1 ring-[var(--color-ink)]/[0.06] shadow-[0_10px_28px_rgba(4,17,31,0.08)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2">
                  <ImageWithFallback
                    src={book.coverSrc}
                    alt={book.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </button>
            ))}
          </div>
        </Reveal>
      </section>
    </main>
  );
};
