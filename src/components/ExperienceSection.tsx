'use client';

import { Briefcase, GraduationCap } from 'lucide-react';
import { EDUCATION_DATA, EXPERIENCE_DATA } from '@/data/experience';
import { useLang } from '@/lib/i18n';

export default function ExperienceSection() {
  const { lang, t } = useLang();

  return (
    <section
      id="experience"
      className="scroll-mt-16 border-b border-[var(--border-hairline)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Header */}
        <div data-reveal className="mb-12 max-w-2xl space-y-3">
          <p className="font-mono text-[12px] tabular-nums text-[var(--accent)]">
            {t('04 / Perjalanan', '04 / Journey')}
          </p>
          <h2 className="text-[28px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)]">
            {t('Pendidikan dan pengalaman', 'Education and experience')}
          </h2>
          <p className="text-[15px] leading-[1.6] text-[var(--text-secondary)]">
            {t(
              'Latar belakang akademik serta perjalanan eksplorasi rekayasa perangkat lunak dan perancangan antarmuka',
              'Academic background alongside hands-on software engineering and interface design milestones'
            )}
          </p>
        </div>

        {/* 2-Column Structured Ledger */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Column 1: Pendidikan */}
          <div data-reveal data-delay="1" className="space-y-6">
            <div className="flex items-center gap-2 border-b border-[var(--border-hairline)] pb-4">
              <GraduationCap
                className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h3 className="text-[16px] font-medium text-[var(--text-primary)]">
                {t('Pendidikan', 'Education')}
              </h3>
            </div>

            <ol data-reveal-group className="divide-y divide-[var(--border-hairline)]">
              {EDUCATION_DATA.map((item, idx) => (
                <li
                  key={`${item.year}-${item.org}`}
                  className="motion-row group py-6 first:pt-2 last:pb-0 space-y-2"
                >
                  <div className="flex items-center justify-between gap-4 font-mono text-[12px] tabular-nums">
                    <span className={idx === 0 ? 'text-[var(--accent)]' : 'text-[var(--text-muted)] transition-colors duration-200 group-hover:text-[var(--accent)]'}>
                      {lang === 'en' ? item.yearEn : item.year}
                    </span>
                    <span className="text-[var(--text-muted)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h4 className="text-[16px] font-medium leading-snug text-[var(--text-primary)]">
                    {lang === 'en' ? item.titleEn : item.title}
                  </h4>
                  <p className="font-mono text-[12px] text-[var(--text-muted)]">
                    {lang === 'en' ? item.orgEn : item.org}
                  </p>
                  <p className="text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                    {lang === 'en' ? item.descEn : item.desc}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Column 2: Pengalaman */}
          <div data-reveal data-delay="2" className="space-y-6">
            <div className="flex items-center gap-2 border-b border-[var(--border-hairline)] pb-4">
              <Briefcase
                className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h3 className="text-[16px] font-medium text-[var(--text-primary)]">
                {t('Pengalaman', 'Experience')}
              </h3>
            </div>

            <ol data-reveal-group className="divide-y divide-[var(--border-hairline)]">
              {EXPERIENCE_DATA.map((item, idx) => (
                <li
                  key={`${item.year}-${item.title}`}
                  className="motion-row group py-6 first:pt-2 last:pb-0 space-y-2"
                >
                  <div className="flex items-center justify-between gap-4 font-mono text-[12px] tabular-nums">
                    <span className={idx === 0 ? 'text-[var(--accent)]' : 'text-[var(--text-muted)] transition-colors duration-200 group-hover:text-[var(--accent)]'}>
                      {lang === 'en' ? item.yearEn : item.year}
                    </span>
                    <span className="text-[var(--text-muted)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h4 className="text-[16px] font-medium leading-snug text-[var(--text-primary)]">
                    {lang === 'en' ? item.titleEn : item.title}
                  </h4>
                  <p className="font-mono text-[12px] text-[var(--text-muted)]">
                    {lang === 'en' ? item.orgEn : item.org}
                  </p>
                  <p className="text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                    {lang === 'en' ? item.descEn : item.desc}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
