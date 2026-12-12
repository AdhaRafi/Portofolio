'use client';

import { Gamepad2, Globe, Palette, Terminal, Users } from 'lucide-react';

const LANGUAGES = [
  { code: 'ID', name: 'Bahasa Indonesia', level: 'Penutur asli' },
  { code: 'EN', name: 'Bahasa Inggris', level: 'Kemampuan kerja dasar' },
];

const INTERESTS = [
  { icon: Gamepad2, label: 'Kompetisi esports & strategi Free Fire' },
  { icon: Palette, label: 'Eksplorasi desain antarmuka UI/UX' },
  { icon: Terminal, label: 'Arsitektur web & teknologi baru' },
  { icon: Users, label: 'Kolaborasi komunitas dan proyek tim' },
];

export default function ExtrasSection() {
  return (
    <section
      aria-label="Bahasa dan minat"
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
                Bahasa
              </h3>
            </div>

            <div className="space-y-3">
              {LANGUAGES.map((lang) => (
                <div
                  key={lang.code}
                  className="flex items-center justify-between gap-4 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-6 w-8 shrink-0 items-center justify-center rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-raised)] font-mono text-[12px] font-medium text-[var(--text-secondary)]">
                      {lang.code}
                    </span>
                    <span className="text-[14px] font-medium text-[var(--text-primary)]">
                      {lang.name}
                    </span>
                  </div>
                  <span className="font-mono text-[12px] text-[var(--text-muted)]">
                    {lang.level}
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
                Minat dan fokus
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {INTERESTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-4 py-3"
                  >
                    <Icon
                      className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="text-[14px] text-[var(--text-primary)]">
                      {item.label}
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
