'use client';

import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { DEFAULT_PORTFOLIO_ACHIEVEMENTS, type Achievement } from '@/data/achievements';
import { useLang } from '@/lib/i18n';

export default function AchievementsSection() {
  const { lang, t } = useLang();
  const [lightboxItem, setLightboxItem] = useState<Achievement | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  const [featured, ...otherAchievements] = DEFAULT_PORTFOLIO_ACHIEVEMENTS;

  return (
    <section
      id="achievements"
      className="scroll-mt-16 border-b border-[var(--border-hairline)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Header */}
        <div data-reveal className="mb-12 max-w-2xl space-y-3">
          <p className="font-mono text-[12px] tabular-nums text-[var(--accent)]">
            {t('06 / Pencapaian', '06 / Achievements')}
          </p>
          <h2 className="text-[28px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)]">
            {t('Pencapaian dan penghargaan', 'Achievements and recognition')}
          </h2>
          <p className="text-[15px] leading-[1.6] text-[var(--text-secondary)]">
            {t(
              'Rekam jejak kontribusi open source, pameran karya kejuruan, dan pembelajaran teknis mandiri',
              'Track record of open-source contributions, vocational showcases, and self-directed technical learning'
            )}
          </p>
        </div>

        {/* Asymmetric showcase: featured open-source banner left, structured catalog right */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Featured visual achievement */}
          {featured && (
            <article data-reveal data-delay="1" className="lg:col-span-6 surface-card motion-card flex flex-col overflow-hidden">
              {featured.image && (
                <button
                  type="button"
                  onClick={() => setLightboxItem(featured)}
                  aria-label={t(`Perbesar foto ${featured.title}`, `Expand photo ${featured.titleEn}`)}
                  className="group relative block aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-deep)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]"
                >
                  <img
                    src={featured.image}
                    alt={lang === 'en' ? featured.titleEn : featured.title}
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex h-8 items-center gap-2 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-page)]/90 px-3 text-[12px] font-medium text-[var(--text-primary)] backdrop-blur-sm transition-transform duration-300 ease-[var(--ease-out)] group-hover:-translate-y-0.5">
                    <Expand className="h-4 w-4 text-[var(--text-muted)]" strokeWidth={1.5} aria-hidden="true" />
                    <span>{t('Perbesar foto', 'Expand photo')}</span>
                  </span>
                </button>
              )}

              <div className="flex flex-1 flex-col justify-between p-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-4 font-mono text-[12px]">
                    <span className="text-[var(--accent)]">
                      01 · {lang === 'en' ? featured.badgeTextEn : featured.badgeText}
                    </span>
                    <span className="tabular-nums text-[var(--text-muted)]">
                      {featured.year}
                    </span>
                  </div>

                  <h3 className="text-[20px] font-medium leading-snug text-[var(--text-primary)]">
                    {lang === 'en' ? featured.titleEn : featured.title}
                  </h3>

                  <p className="font-mono text-[12px] text-[var(--text-muted)]">
                    {lang === 'en' ? featured.subtitleEn : featured.subtitle}
                  </p>

                  <p className="text-[14px] leading-[1.65] text-[var(--text-secondary)]">
                    {lang === 'en' ? featured.descEn : featured.desc}
                  </p>
                </div>

                <p className="mt-6 border-t border-[var(--border-hairline)] pt-4 font-mono text-[12px] text-[var(--text-muted)]">
                  {(lang === 'en' ? featured.tagsEn : featured.tags).join(' · ')}
                </p>
              </div>
            </article>
          )}

          {/* Other achievements structured vertical ledger */}
          <div data-reveal-group className="lg:col-span-6 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-card)] divide-y divide-[var(--border-hairline)]">
            {otherAchievements.map((ach, index) => (
              <article key={ach.id} className="motion-row p-6 space-y-2">
                <div className="flex items-center justify-between gap-4 font-mono text-[12px] text-[var(--text-muted)]">
                  <span className="tabular-nums">
                    {String(index + 2).padStart(2, '0')} · {lang === 'en' ? ach.badgeTextEn : ach.badgeText}
                  </span>
                  <span className="tabular-nums">{ach.year}</span>
                </div>

                <h3 className="text-[17px] font-medium leading-snug text-[var(--text-primary)]">
                  {lang === 'en' ? ach.titleEn : ach.title}
                </h3>

                <p className="font-mono text-[12px] text-[var(--text-muted)]">
                  {lang === 'en' ? ach.subtitleEn : ach.subtitle}
                </p>

                <p className="text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                  {lang === 'en' ? ach.descEn : ach.desc}
                </p>

                <p className="pt-1 font-mono text-[12px] text-[var(--text-muted)]">
                  {(lang === 'en' ? ach.tagsEn : ach.tags).join(' · ')}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Photo Lightbox */}
      {lightboxItem && lightboxItem.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'en' ? lightboxItem.titleEn : lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="modal-pop w-full max-w-3xl overflow-hidden rounded-[16px] border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-[var(--shadow-float)]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] px-5 py-3">
              <span className="truncate font-mono text-[12px] tabular-nums text-[var(--text-secondary)]">
                {lightboxItem.year} · {lang === 'en' ? lightboxItem.titleEn : lightboxItem.title}
              </span>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label={t('Tutup pratinjau foto', 'Close photo preview')}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[6px] text-[var(--text-muted)] transition-colors duration-150 hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
            <div className="bg-[var(--bg-deep)] p-4">
              <img
                src={lightboxItem.image}
                alt={lang === 'en' ? lightboxItem.titleEn : lightboxItem.title}
                className="mx-auto max-h-[64vh] w-auto rounded-[8px] object-contain"
              />
            </div>
            <div className="space-y-1 px-5 py-4">
              <p className="font-mono text-[12px] text-[var(--text-muted)]">
                {lang === 'en' ? lightboxItem.subtitleEn : lightboxItem.subtitle}
              </p>
              <p className="text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                {lang === 'en' ? lightboxItem.descEn : lightboxItem.desc}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
