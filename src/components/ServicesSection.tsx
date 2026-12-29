'use client';

import Link from 'next/link';
import { ArrowUpRight, Code, Database, Layout, Wrench } from 'lucide-react';
import { SERVICES_DATA, type Service } from '@/data/services';
import { useLang } from '@/lib/i18n';

function ServiceIcon({ name }: { name: Service['iconName'] }) {
  switch (name) {
    case 'database':
      return <Database className="h-4 w-4 text-[var(--text-muted)]" strokeWidth={1.5} aria-hidden="true" />;
    case 'code':
      return <Code className="h-4 w-4 text-[var(--text-muted)]" strokeWidth={1.5} aria-hidden="true" />;
    case 'figma':
      return <Layout className="h-4 w-4 text-[var(--text-muted)]" strokeWidth={1.5} aria-hidden="true" />;
    case 'tool':
      return <Wrench className="h-4 w-4 text-[var(--text-muted)]" strokeWidth={1.5} aria-hidden="true" />;
  }
}

export default function ServicesSection() {
  const { lang, t } = useLang();

  return (
    <section
      id="services"
      className="scroll-mt-16 border-b border-[var(--border-hairline)] bg-[var(--bg-section-alt)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left intro column */}
          <div data-reveal className="lg:col-span-4 space-y-4">
            <p className="font-mono text-[12px] tabular-nums text-[var(--accent)]">
              {t('05 / Layanan', '05 / Services')}
            </p>
            <h2 className="text-[28px] sm:text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)]">
              {t('Layanan yang saya kerjakan', 'Services I offer')}
            </h2>
            <p className="text-[15px] leading-[1.6] text-[var(--text-secondary)]">
              {t(
                'Tersedia untuk proyek website personal, sistem informasi organisasi, hingga perancangan antarmuka dan prototipe Figma.',
                'Available for personal websites, organization web systems, fullstack apps, and interactive Figma UI/UX design.'
              )}
            </p>
            <div className="pt-2">
              <Link
                href="#contact"
                className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--accent)] transition-opacity duration-150 hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[4px]"
              >
                <span>{t('Diskusikan kebutuhan proyek', 'Discuss your project')}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-250 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right 2x2 capability grid */}
          <div data-reveal-group className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {SERVICES_DATA.map((service) => (
              <div
                key={service.num}
                className="surface-card motion-card group flex flex-col justify-between p-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[12px] tabular-nums text-[var(--text-muted)] transition-colors duration-200 group-hover:text-[var(--accent)]">
                      {service.num}
                    </span>
                    <span className="transition-transform duration-300 ease-[var(--ease-spring)] group-hover:scale-110">
                      <ServiceIcon name={service.iconName} />
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-[17px] font-medium leading-snug text-[var(--text-primary)]">
                      {lang === 'en' ? service.titleEn : service.title}
                    </h3>
                    <p className="font-mono text-[12px] text-[var(--text-muted)]">
                      {lang === 'en' ? service.scopeEn : service.scope}
                    </p>
                  </div>

                  <p className="text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                    {lang === 'en' ? service.descEn : service.desc}
                  </p>
                </div>

                <div className="mt-6 border-t border-[var(--border-hairline)] pt-4">
                  <Link
                    href="#contact"
                    className="group/link inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[4px]"
                  >
                    <span>{t('Ajukan pertanyaan', 'Ask a question')}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-250 ease-[var(--ease-out)] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
