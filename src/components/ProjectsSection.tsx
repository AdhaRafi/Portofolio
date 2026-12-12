'use client';

import { useState } from 'react';
import { DEFAULT_PORTFOLIO_PROJECTS, type ProjectCategory } from '@/data/projects';
import { ProjectCard } from '@/components/ui/project-card';

type FilterKey = 'all' | ProjectCategory;

const FILTERS: Array<{ key: FilterKey; label: string }> = [
  { key: 'all', label: 'Semua' },
  { key: 'web', label: 'Web Fullstack' },
  { key: '3d', label: '3D & Game' },
  { key: 'mobile', label: 'Mobile & AI' },
  { key: 'tools', label: 'Open Source' },
];

export default function ProjectsSection() {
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
              03 / Proyek GitHub
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)]">
              Proyek dari github.com/AdhaRafi
            </h2>
            <p className="text-[15px] leading-[1.6] text-[var(--text-secondary)]">
              Repositori nyata meliputi open source, aplikasi web fullstack, 3D interaktif,
              hingga aplikasi Android dan AI
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori proyek"
            className="inline-flex flex-wrap self-start rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-1 lg:self-auto"
          >
            {FILTERS.map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.key)}
                  className={`h-8 cursor-pointer rounded-[6px] px-3 text-[13px] transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    active
                      ? 'bg-[var(--bg-raised)] font-medium text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column ProjectCard Grid displaying real captured Home & Dashboard screenshots */}
        <div data-reveal data-delay="1" className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.desc}
              meta={
                project.stars
                  ? `${project.categoryBadge} · ★ ${project.stars} · ${project.year}`
                  : `${project.categoryBadge} · ${project.year}`
              }
              tags={project.tags}
              imgSrc={project.image}
              imgClassName={
                project.id === 'proj_pasarnusa' ? 'object-left-top' : 'object-top'
              }
              link={project.primaryBtnUrl}
              linkText={project.primaryBtnText}
              secondaryLink={project.secondaryBtnUrl}
              secondaryLinkText={project.secondaryBtnText}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
