'use client';

import { DEFAULT_PORTFOLIO_PROJECTS } from '@/data/projects';
import { TECH_STACK_ITEMS } from '@/data/skills';
import { useLang } from '@/lib/i18n';

const METRICS = [
  {
    value: '107+',
    label: 'Bintang GitHub',
    labelEn: 'GitHub stars',
    note: 'antigravity-mcp-starter-pack',
    noteEn: 'antigravity-mcp-starter-pack',
  },
  {
    value: String(DEFAULT_PORTFOLIO_PROJECTS.length),
    label: 'Proyek unggulan',
    labelEn: 'Featured projects',
    note: 'Rust, web, 3D, mobile & open source',
    noteEn: 'Rust, web, 3D, mobile & open source',
  },
  {
    value: String(TECH_STACK_ITEMS.length),
    label: 'Teknologi & alat',
    labelEn: 'Tech & tools',
    note: 'Laravel, Next.js, React & Figma',
    noteEn: 'Laravel, Next.js, React & Figma',
  },
  {
    value: 'PPLG',
    label: 'SMK Telkom Purwokerto',
    labelEn: 'SMK Telkom Purwokerto',
    note: 'Rekayasa perangkat lunak',
    noteEn: 'Software engineering',
  },
];

export default function StatsSection() {
  const { lang, t } = useLang();

  return (
    <section
      aria-label={t('Ringkasan capaian', 'Key highlights')}
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-section-alt)] py-12"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div data-reveal-group className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className="group space-y-1 border-l border-[var(--border-hairline)] pl-4 transition-[border-color,transform] duration-300 ease-[var(--ease-out)] hover:border-[var(--accent)] hover:translate-x-0.5"
            >
              <div
                className={`font-mono text-[28px] sm:text-[32px] font-medium leading-none tabular-nums tracking-[-0.02em] ${
                  idx === 0 ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'
                }`}
              >
                {metric.value}
              </div>
              <p className="pt-1 text-[14px] font-medium text-[var(--text-primary)]">
                {lang === 'en' ? metric.labelEn : metric.label}
              </p>
              <p className="font-mono text-[12px] text-[var(--text-muted)]">
                {lang === 'en' ? metric.noteEn : metric.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
