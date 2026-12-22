import React from 'react';
import { Lock } from 'lucide-react';
import { usePortfolioRouter } from '../context/RouterContext';
import { CaseStudy } from '../types/portfolio';
import { isCaseStudyProtected } from './CaseStudyPasswordGate';
import { ProjectShowcaseThumb } from './ProjectShowcaseThumb';

interface ProjectCardProps {
  project: CaseStudy;
  compact?: boolean;
  titleOnly?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  compact = false,
  titleOnly = false,
}) => {
  const { navigate } = usePortfolioRouter();
  const isProtected = isCaseStudyProtected(project.slug);

  const handleOpen = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(`/work/${project.slug}`);
  };

  return (
    <article className="group">
      <a
        href={`/work/${project.slug}`}
        onClick={handleOpen}
        aria-label={isProtected ? `${project.title} (password protected)` : project.title}
        className={`block focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-4 ${
          compact ? 'rounded-[20px] sm:rounded-[32px]' : 'rounded-[32px]'
        }`}
      >
        <ProjectShowcaseThumb slug={project.slug} compact={compact} />

        <div className={titleOnly ? 'mt-2.5 sm:mt-3' : compact ? 'mt-4' : 'mt-5'}>
          {!titleOnly && (
            <div className="flex items-center gap-2 type-body-xxs text-[var(--color-ink-muted)] mb-1.5 tabular-nums">
              <span>{project.number}</span>
              <span aria-hidden="true">&middot;</span>
              <span>{project.client}</span>
              <span aria-hidden="true">&middot;</span>
              <span>{project.year}</span>
            </div>
          )}

          <h3
            className={`inline-flex items-center gap-1.5 ${
              titleOnly
                ? `${
                    compact ? 'type-body-xs sm:type-body-s' : 'type-body-s'
                  } text-[var(--color-ink-muted)] group-hover:text-[var(--color-ink)] transition-colors`
                : 'type-h3 text-[var(--color-ink)] group-hover:text-[var(--color-accent-text)] transition-colors'
            }`}
          >
            {isProtected && (
              <Lock className="w-3.5 h-3.5 shrink-0 opacity-75" aria-hidden="true" />
            )}
            <span>{project.title}</span>
          </h3>

          {!compact && !titleOnly && (
            <p className="mt-2 type-body-s text-[var(--color-ink-muted)] line-clamp-2 max-w-[520px]">
              {project.summary}
            </p>
          )}
        </div>
      </a>
    </article>
  );
};
