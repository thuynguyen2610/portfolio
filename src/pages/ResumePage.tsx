import React, { useState } from 'react';
import { DESIGNER_PROFILE, RESUME_DATA } from '../data/profile';
import { CV_DOWNLOAD_FILENAME, CV_PDF_PATH } from '../utils/cvPdf';

export const ResumePage: React.FC = () => {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadClick = () => {
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2600);
  };

  return (
    <main className="max-w-[920px] mx-auto px-6 md:px-10">
      {/* Header & Download Actions */}
      <section className="pt-[40px] pb-[28px] border-b border-[var(--color-hairline)] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <h1 className="type-h1 text-[var(--color-ink)]">
            {DESIGNER_PROFILE.name}
          </h1>
          <p className="mt-2 type-body-m text-[var(--color-ink)]">
            {DESIGNER_PROFILE.role}
          </p>
          <p className="mt-1 type-body-s text-[var(--color-ink-muted)]">
            {DESIGNER_PROFILE.specialty}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 no-print">
          <a
            href={CV_PDF_PATH}
            download={CV_DOWNLOAD_FILENAME}
            onClick={handleDownloadClick}
            className="inline-flex items-center justify-center min-h-[44px] bg-[var(--color-accent)] text-[var(--color-accent-ink)] type-body-xs-sb px-6 py-2.5 rounded-full hover:bg-[var(--color-accent-hover)] active:scale-[0.98] transition-all whitespace-nowrap"
          >
            {downloaded ? 'Resume Downloaded' : 'Download Resume'}
          </a>
        </div>
      </section>

      {/* Summary */}
      <section className="py-[28px] border-b border-[var(--color-hairline)] grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-3">
          <h2 className="type-h2-sm text-[var(--color-ink)]">Summary</h2>
        </div>
        <div className="md:col-span-9">
          <p className="type-body-m text-[var(--color-ink)]/90">{RESUME_DATA.summary}</p>
        </div>
      </section>

      {/* Experience */}
      <section className="py-[28px] border-b border-[var(--color-hairline)] grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-3">
          <h2 className="type-h2-sm text-[var(--color-ink)]">Experience</h2>
        </div>
        <div className="md:col-span-9 space-y-10">
          {RESUME_DATA.experience.map((job) => (
            <article key={job.company + job.period}>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="type-h3 text-[var(--color-ink)]">
                  {job.title}{' '}
                  <span className="font-normal text-[var(--color-ink-muted)]">at</span>{' '}
                  {job.company}
                </h3>
                <span className="type-body-xxs text-[var(--color-ink-muted)] tabular-nums shrink-0">
                  {job.period}
                </span>
              </div>
              <ul className="mt-3.5 space-y-2 type-body-s text-[var(--color-ink)]/85 list-disc pl-4">
                {job.highlights.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Core Skills */}
      <section className="py-[28px] border-b border-[var(--color-hairline)] grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-3">
          <h2 className="type-h2-sm text-[var(--color-ink)]">Core Skills</h2>
        </div>
        <div className="md:col-span-9 space-y-6">
          {RESUME_DATA.coreSkills.map((group) => (
            <div key={group.category}>
              <h3 className="type-h4 text-[var(--color-ink)] mb-1.5">{group.category}</h3>
              <p className="type-body-s text-[var(--color-ink-muted)]">
                {group.items.join(' • ')}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Languages */}
      <section className="pt-[28px] pb-[20px] grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-3">
          <h2 className="type-h2-sm text-[var(--color-ink)]">
            Education &amp; Languages
          </h2>
        </div>
        <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-12 gap-8">
          <div className="sm:col-span-7 space-y-5">
            <h3 className="type-h4 text-[var(--color-ink)]">Education</h3>
            {RESUME_DATA.education.map((edu) => (
              <div key={edu.degree + edu.school}>
                <p className="type-body-s font-semibold text-[var(--color-ink)]">{edu.degree}</p>
                <p className="type-body-xs text-[var(--color-ink-muted)] mt-0.5 tabular-nums">
                  {edu.school} &middot; {edu.period}
                </p>
              </div>
            ))}
          </div>

          <div className="sm:col-span-5 space-y-3">
            <h3 className="type-h4 text-[var(--color-ink)]">Languages</h3>
            <ul className="space-y-2 type-body-s">
              {RESUME_DATA.languages.map((lang) => (
                <li key={lang.name} className="text-[var(--color-ink)]">
                  <span className="font-semibold">{lang.name}</span>{' '}
                  <span className="text-[var(--color-ink-muted)]">&middot; {lang.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
};
