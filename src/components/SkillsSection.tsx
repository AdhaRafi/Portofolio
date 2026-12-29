'use client';

import { SKILL_DOMAINS, TECH_STACK_ITEMS, type TechCategory } from '@/data/skills';
import { useLang } from '@/lib/i18n';

const TECH_GROUPS: Array<{ key: TechCategory; label: string; labelEn: string }> = [
  { key: 'antarmuka', label: 'Antarmuka & frontend', labelEn: 'Interface & frontend' },
  { key: 'backend', label: 'Backend & basis data', labelEn: 'Backend & databases' },
  { key: 'desain', label: 'Desain & alur kerja', labelEn: 'Design & workflow' },
];

export default function SkillsSection() {
  const { lang, t } = useLang();

  return (
    <section
      id="skills"
      className="scroll-mt-16 border-b border-[var(--border-hairline)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section header */}
        <div data-reveal className="mb-12 max-w-2xl space-y-3">
          <p className="font-mono text-[12px] tabular-nums text-[var(--accent)]">
            {t('02 / Keahlian', '02 / Skills')}
          </p>
          <h2 className="text-[28px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)]">
            {t('Keahlian dan perangkat kerja', 'Skills and toolkit')}
          </h2>
          <p className="text-[15px] leading-[1.6] text-[var(--text-secondary)]">
            {t(
              'Bidang teknis dan teknologi yang saya gunakan sehari-hari dari tahap rancangan hingga implementasi aplikasi web',
              'Core engineering domains and tools I use every day from interface prototyping through production deployment'
            )}
          </p>
        </div>

        {/* Asymmetric 12-col split: structured domains left, categorized tech inventory right */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: 4 structured capability tracks (no subjective percentage bars) */}
          <div data-reveal-group className="lg:col-span-7 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            {SKILL_DOMAINS.map((domain) => (
              <div
                key={domain.id}
                className="motion-row group grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6"
              >
                <div className="sm:col-span-2">
                  <span className="font-mono text-[12px] tabular-nums text-[var(--text-muted)] transition-colors duration-250 group-hover:text-[var(--accent)]">
                    {domain.index}
                  </span>
                </div>

                <div className="sm:col-span-10 space-y-2">
                  <h3 className="text-[17px] font-medium leading-snug text-[var(--text-primary)]">
                    {lang === 'en' ? domain.titleEn : domain.title}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                    {lang === 'en' ? domain.summaryEn : domain.summary}
                  </p>
                  <p className="pt-1 font-mono text-[12px] text-[var(--text-muted)]">
                    {domain.tools.join(' · ')}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: grouped static technology matrix */}
          <div data-reveal data-delay="2" className="lg:col-span-5">
            <div className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 space-y-6">
              <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
                <h3 className="text-[15px] font-medium text-[var(--text-primary)]">
                  {t('Daftar teknologi', 'Tech stack')}
                </h3>
                <span className="font-mono text-[12px] tabular-nums text-[var(--text-muted)]">
                  {TECH_STACK_ITEMS.length} {t('alat', 'tools')}
                </span>
              </div>

              <div className="space-y-6">
                {TECH_GROUPS.map((group) => {
                  const items = TECH_STACK_ITEMS.filter((item) => item.category === group.key);
                  return (
                    <div key={group.key} className="space-y-3">
                      <p className="text-[13px] font-medium text-[var(--text-secondary)]">
                        {lang === 'en' ? group.labelEn : group.label}
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {items.map((item) => (
                          <div
                            key={item.name}
                            className="group flex h-10 items-center gap-1.5 sm:gap-2 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-2.5 sm:px-3 transition-[transform,border-color,background-color] duration-250 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:bg-[var(--bg-raised)]/40"
                          >
                            <span className="flex h-4 w-4 shrink-0 items-center justify-center transition-transform duration-300 ease-[var(--ease-spring)] group-hover:scale-110">
                              <img
                                src={item.logo}
                                alt=""
                                aria-hidden="true"
                                width={16}
                                height={16}
                                loading="lazy"
                                decoding="async"
                                className={`h-4 w-4 object-contain ${
                                  item.invertInDark ? 'dark:invert' : ''
                                }`}
                                draggable={false}
                              />
                            </span>
                            <span className="truncate text-[12px] sm:text-[13px] text-[var(--text-primary)]">
                              {item.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
