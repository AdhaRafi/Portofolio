'use client';

import { Code2, Globe, Palette, Terminal, Users } from 'lucide-react';
import { useLang } from '@/lib/i18n';

const LANGUAGES = [
  {
    code: 'ID',
    name: 'Bahasa Indonesia',
    nameEn: 'Indonesian',
    level: 'Penutur asli',
    levelEn: 'Native',
  },
  {
    code: 'EN',
    name: 'Bahasa Inggris',
    nameEn: 'English',
    level: 'Kemampuan kerja dasar',
    levelEn: 'Working proficiency',
  },
];

const INTERESTS = [
  {
    icon: Code2,
    label: 'Kontribusi open source & alat developer',
    labelEn: 'Open-source contributions & developer tools',
  },
  {
    icon: Palette,
    label: 'Eksplorasi desain antarmuka UI/UX',
    labelEn: 'UI/UX interface design exploration',
  },
  {
    icon: Terminal,
    label: 'Arsitektur web & teknologi baru',
    labelEn: 'Web architecture & emerging tech',
  },
  {
    icon: Users,
    label: 'Kolaborasi komunitas dan proyek tim',
    labelEn: 'Community & team project collaboration',
  },
];

export default function ExtrasSection() {
  const { lang, t } = useLang();

  return (
    <section
      aria-label={t('Bahasa dan minat', 'Languages and interests')}
      className="border-b border-[var(--border-hairline)] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Languages */}
          <div data-reveal className="lg:col-span-5 surface-card p-6 space-y-5">
            <div className="flex items-center gap-2 border-b border-[var(--border-hairline)] pb-4">
              <Globe
                className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h3 className="text-[16px] font-medium text-[var(--text-primary)]">
                {t('Bahasa', 'Languages')}
              </h3>
            </div>

            <div className="space-y-3">
              {LANGUAGES.map((item) => (
                <div
                  key={item.code}
                  className="motion-row flex items-center justify-between gap-4 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-4 py-3 hover:border-[var(--border-strong)]"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-6 w-8 shrink-0 items-center justify-center rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-raised)] font-mono text-[12px] font-medium text-[var(--text-secondary)]">
                      {item.code}
                    </span>
                    <span className="text-[14px] font-medium text-[var(--text-primary)]">
                      {lang === 'en' ? item.nameEn : item.name}
                    </span>
                  </div>
                  <span className="font-mono text-[12px] text-[var(--text-muted)]">
                    {lang === 'en' ? item.levelEn : item.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div data-reveal data-delay="1" className="lg:col-span-7 surface-card p-6 space-y-5">
            <div className="flex items-center gap-2 border-b border-[var(--border-hairline)] pb-4">
              <Terminal
                className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h3 className="text-[16px] font-medium text-[var(--text-primary)]">
                {t('Minat dan fokus', 'Interests and focus')}
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {INTERESTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="motion-row group flex items-center gap-3 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-4 py-3 hover:border-[var(--border-strong)]"
                  >
                    <Icon
                      className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-colors duration-200 group-hover:text-[var(--accent)]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="text-[14px] text-[var(--text-primary)]">
                      {lang === 'en' ? item.labelEn : item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
