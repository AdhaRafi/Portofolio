'use client';

import { Briefcase, GraduationCap } from 'lucide-react';
import { EDUCATION_DATA, EXPERIENCE_DATA } from '@/data/experience';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-16 border-b border-[var(--border-hairline)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Header */}
        <div data-reveal className="mb-12 max-w-2xl space-y-3">
          <p className="font-mono text-[12px] tabular-nums text-[var(--accent)]">
            04 / Perjalanan
          </p>
          <h2 className="text-[28px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)]">
            Pendidikan dan pengalaman
          </h2>
          <p className="text-[15px] leading-[1.6] text-[var(--text-secondary)]">
            Latar belakang akademik serta perjalanan eksplorasi rekayasa perangkat lunak dan
            kepemimpinan tim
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
                Pendidikan
              </h3>
            </div>

            <ol className="divide-y divide-[var(--border-hairline)]">
              {EDUCATION_DATA.map((item, idx) => (
                <li
                  key={`${item.year}-${item.org}`}
                  className="grid grid-cols-1 gap-2 py-5 first:pt-0 sm:grid-cols-12 sm:gap-4"
                >
                  <div className="sm:col-span-4">
                    <span className="font-mono text-[12px] tabular-nums text-[var(--text-muted)]">
                      {item.year}
                    </span>
                  </div>
                  <div className="sm:col-span-8 space-y-1.5">
                    <h4 className="text-[15px] font-medium text-[var(--text-primary)]">
                      {item.org}
                    </h4>
                    <p
                      className={`text-[13px] ${
                        idx === 0
                          ? 'font-medium text-[var(--accent)]'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {item.title}
                    </p>
                    <p className="pt-1 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                      {item.desc}
                    </p>
                  </div>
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
                Pengalaman dan aktivitas
              </h3>
            </div>

            <ol className="divide-y divide-[var(--border-hairline)]">
              {EXPERIENCE_DATA.map((item, idx) => (
                <li
                  key={`${item.year}-${item.title}`}
                  className="grid grid-cols-1 gap-2 py-5 first:pt-0 sm:grid-cols-12 sm:gap-4"
                >
                  <div className="sm:col-span-4">
                    <span className="font-mono text-[12px] tabular-nums text-[var(--text-muted)]">
                      {item.year}
                    </span>
                  </div>
                  <div className="sm:col-span-8 space-y-1.5">
                    <h4 className="text-[15px] font-medium text-[var(--text-primary)]">
                      {item.title}
                    </h4>
                    <p
                      className={`text-[13px] ${
                        idx === 0
                          ? 'font-medium text-[var(--accent)]'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {item.org}
                    </p>
                    <p className="pt-1 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                      {item.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
