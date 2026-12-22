import React, { useEffect } from 'react';
import { usePortfolioRouter } from '../context/RouterContext';
import { ArtifactVisual } from './ArtifactVisual';
import { ImageWithFallback } from './ImageWithFallback';
import { ProjectShowcaseThumb } from './ProjectShowcaseThumb';

export const LightboxModal: React.FC = () => {
  const { lightboxItems, lightboxIndex, closeLightbox, setLightboxIndex } = usePortfolioRouter();

  const isOpen = lightboxIndex !== null && lightboxItems[lightboxIndex] !== undefined;
  const current = isOpen ? lightboxItems[lightboxIndex!] : null;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight' && lightboxItems.length > 1) {
        setLightboxIndex((lightboxIndex! + 1) % lightboxItems.length);
      } else if (e.key === 'ArrowLeft' && lightboxItems.length > 1) {
        setLightboxIndex((lightboxIndex! - 1 + lightboxItems.length) % lightboxItems.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, lightboxIndex, lightboxItems.length, closeLightbox, setLightboxIndex]);

  if (!isOpen || !current) return null;

  const hasMultiple = lightboxItems.length > 1;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#04111F]/95 text-white p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={closeLightbox}
    >
      {/* Top Bar */}
      <div
        className={`${current.videoSrc ? 'max-w-[94vw]' : 'max-w-[1280px]'} w-full mx-auto flex items-center justify-between gap-4 pb-4`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2 type-body-xxs text-[var(--color-accent-soft)]">
            {current.category && <span>{current.category}</span>}
            {current.category && hasMultiple && <span aria-hidden="true">&middot;</span>}
            {hasMultiple && (
              <span className="tabular-nums">
                {lightboxIndex! + 1} / {lightboxItems.length}
              </span>
            )}
          </div>
          <h2 className="type-h4 text-white truncate">
            {current.title}
          </h2>
        </div>

        <button
          type="button"
          onClick={closeLightbox}
          aria-label="Close fullscreen viewer"
          className="px-5 py-2.5 inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white type-body-xs-sb transition-colors shrink-0"
        >
          Close
        </button>
      </div>

      {/* Main Media Frame */}
      <div
        className={`flex-1 min-h-0 ${current.videoSrc ? 'max-w-[94vw]' : 'max-w-[1280px]'} w-full mx-auto flex items-center justify-center relative`}
        onClick={(e) => e.stopPropagation()}
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={() =>
              setLightboxIndex((lightboxIndex! - 1 + lightboxItems.length) % lightboxItems.length)
            }
            aria-label="Previous image"
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white type-body-xs-sb transition-colors mr-4 shrink-0"
          >
            Prev
          </button>
        )}

        <div className="w-full h-full flex items-center justify-center overflow-hidden">
          {current.showcaseSlug ? (
            <div className="w-full max-w-[820px]">
              <ProjectShowcaseThumb slug={current.showcaseSlug} />
            </div>
          ) : current.videoSrc ? (
            <video
              src={current.videoSrc}
              controls
              autoPlay
              loop
              playsInline
              preload="auto"
              aria-label={current.imageAlt || current.title}
              className="max-h-full max-w-full w-auto h-auto object-contain rounded-[16px] bg-white shadow-[0_24px_80px_rgba(0,0,0,0.45)]"
            />
          ) : current.imageSrc ? (
            <ImageWithFallback
              src={current.imageSrc}
              alt={current.imageAlt || current.title}
              className="max-h-full max-w-full object-contain rounded-[32px]"
            />
          ) : current.artifactKey ? (
            <div className="w-full max-w-[980px] bg-[var(--color-card)] text-[var(--color-ink)] rounded-[32px] overflow-hidden border border-[var(--color-hairline)]">
              <ArtifactVisual artifactKey={current.artifactKey} expanded />
            </div>
          ) : null}
        </div>

        {hasMultiple && (
          <button
            type="button"
            onClick={() => setLightboxIndex((lightboxIndex! + 1) % lightboxItems.length)}
            aria-label="Next image"
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white type-body-xs-sb transition-colors ml-4 shrink-0"
          >
            Next
          </button>
        )}
      </div>

      {/* Caption & Mobile Controls */}
      <div
        className={`${current.videoSrc ? 'max-w-[94vw]' : 'max-w-[1280px]'} w-full mx-auto pt-4 flex flex-col md:flex-row md:items-center justify-between gap-3`}
        onClick={(e) => e.stopPropagation()}
      >
        {current.caption ? (
          <p className="type-body-xs text-[#C8C8C6] max-w-[760px]">
            {current.caption}
          </p>
        ) : (
          <div />
        )}

        {hasMultiple && (
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex! - 1 + lightboxItems.length) % lightboxItems.length)
              }
              className="flex-1 min-h-[44px] inline-flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full type-body-xs-sb"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => setLightboxIndex((lightboxIndex! + 1) % lightboxItems.length)}
              className="flex-1 min-h-[44px] inline-flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full type-body-xs-sb"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
