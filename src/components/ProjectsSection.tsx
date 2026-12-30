'use client';

import { useState } from 'react';
import { DEFAULT_PORTFOLIO_PROJECTS, type ProjectCategory } from '@/data/projects';
import { ProjectCard } from '@/components/ui/project-card';
import { HoverPill } from '@/components/ui/hover-pill';
import { useLang } from '@/lib/i18n';

type FilterKey = 'all' | ProjectCategory;

const FILTERS: Array<{ key: FilterKey; label: string; labelEn: string }> = [
  { key: 'all', label: 'Semua', labelEn: 'All' },
  { key: 'web', label: 'Web Fullstack', labelEn: 'Fullstack Web' },
  { key: '3d', label: '3D & Game', labelEn: '3D & Game' },
  { key: 'mobile', label: 'Mobile & AI', labelEn: 'Mobile & AI' },
  { key: 'tools', label: 'Open Source', labelEn: 'Open Source' },
];

export default function ProjectsSection() {
  const { lang, t } = useLang();
  const [filter, setFilter] = useState<FilterKey>('all');

  const visibleProjects =
    filter === 'all'
      ? DEFAULT_PORTFOLIO_PROJECTS
      : DEFAULT_PORTFOLIO_PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="portfolio"
      className="scroll-mt-16 border-b border-[var(--border-hairline)] bg-[var(--bg-section-alt)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Header + segmented category filter */}
        <div data-reveal className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-[12px] tabular-nums text-[var(--accent)]">
              {t('03 / Proyek GitHub', '03 / GitHub Projects')}
            </p>
            <h2 className="text-[24px] sm:text-[36px] font-medium leading-[1.26] tracking-[-0.02em] text-[var(--text-primary)]">
              {t('Proyek dari', 'Projects from')}{' '}
              <HoverPill
                href="https://github.com/AdhaRafi"
                className="text-[0.88em] sm:text-[1em]"
              >
                github.com/AdhaRafi
              </HoverPill>
            </h2>
            <p className="text-[15px] leading-[1.6] text-[var(--text-secondary)]">
              {t(
                'Repositori nyata meliputi aplikasi desktop Rust, open source, web fullstack, game 3D & pixel art, hingga aplikasi Android AI',
                'Real repositories spanning Rust desktop apps, open source, fullstack web platforms, 3D & pixel games, and Android AI tools'
              )}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t('Filter kategori proyek', 'Filter project categories')}
            className="inline-flex flex-wrap self-start rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-1 lg:self-auto"
          >
            {FILTERS.map((item) => {
              const active = filter === item.key;
              const count =
                item.key === 'all'
                  ? DEFAULT_PORTFOLIO_PROJECTS.length
                  : DEFAULT_PORTFOLIO_PROJECTS.filter((p) => p.category === item.key).length;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.key)}
                  className={`inline-flex h-9 sm:h-8 cursor-pointer items-center gap-1.5 rounded-[6px] px-3 text-[13px] transition-[background-color,color,transform] duration-200 ease-[var(--ease-out)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    active
                      ? 'bg-[var(--bg-raised)] font-medium text-[var(--text-primary)] shadow-xs'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{lang === 'en' ? item.labelEn : item.label}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      active ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column ProjectCard Grid displaying real captured Home & Dashboard screenshots */}
        <div
          data-reveal-group
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleProjects.map((project, idx) => {
            const badge = lang === 'en' ? project.categoryBadgeEn : project.categoryBadge;
            return (
              <ProjectCard
                key={`${filter}-${project.id}`}
                style={
                  filter !== 'all'
                    ? { animationDelay: `${Math.min(idx, 8) * 40}ms` }
                    : undefined
                }
                className={filter !== 'all' ? 'filter-settle' : undefined}
                title={lang === 'en' ? project.titleEn : project.title}
                description={lang === 'en' ? project.descEn : project.desc}
                meta={
                  project.stars
                    ? `${badge} · ★ ${project.stars} · ${project.year}`
                    : `${badge} · ${project.year}`
                }
                tags={project.tags}
                imgSrc={project.image}
                imgClassName={
                  project.id === 'proj_pasarnusa' ? 'object-left-top' : 'object-top'
                }
                link={project.primaryBtnUrl}
                linkText={lang === 'en' ? project.primaryBtnTextEn : project.primaryBtnText}
                secondaryLink={project.secondaryBtnUrl}
                secondaryLinkText={project.secondaryBtnText}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
