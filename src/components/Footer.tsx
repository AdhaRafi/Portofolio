'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import AsciiFaceCanvas from './AsciiFaceCanvas';
import { GithubIcon, InstagramIcon } from './SocialIcons';

const NAV_COLUMNS = [
  {
    title: 'Navigasi',
    titleEn: 'Navigation',
    links: [
      { label: 'Tentang', labelEn: 'About', href: '#about' },
      { label: 'Keahlian', labelEn: 'Skills', href: '#skills' },
      { label: 'Proyek', labelEn: 'Projects', href: '#portfolio' },
      { label: 'Perjalanan', labelEn: 'Journey', href: '#experience' },
    ],
  },
  {
    title: 'Bagian lain',
    titleEn: 'More',
    links: [
      { label: 'Layanan', labelEn: 'Services', href: '#services' },
      { label: 'Pencapaian', labelEn: 'Achievements', href: '#achievements' },
      { label: 'Testimoni', labelEn: 'Testimonials', href: '#testimonials' },
      { label: 'Kontak', labelEn: 'Contact', href: '#contact' },
    ],
  },
] as const;

export default function Footer() {
  const { lang, t } = useLang();
  const showcaseRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const line3Ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const showcase = showcaseRef.current;
    if (!showcase) return;

    const applyProgress = (p: number) => {
      const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
      const t1 = clamp01(p / 0.44);
      const t2 = clamp01((p - 0.24) / 0.44);
      const t3 = clamp01((p - 0.5) / 0.5);

      const pos1 = -16 + t1 * 134;
      const pos2 = -16 + t2 * 134;
      const pos3 = -14 + t3 * 128;

      line1Ref.current?.style.setProperty('--pos', `${pos1.toFixed(1)}%`);
      line2Ref.current?.style.setProperty('--pos', `${pos2.toFixed(1)}%`);
      line3Ref.current?.style.setProperty('--pos', `${pos3.toFixed(1)}%`);
      line3Ref.current?.style.setProperty('--glow', (t3 * 0.32).toFixed(3));
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      applyProgress(1);
      return;
    }

    let rafId = 0;
    const updateOnScroll = () => {
      rafId = 0;
      const rect = showcase.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      // Scrub smoothly as footer rises from viewport bottom into reading position
      const pPos = (vh * 0.94 - rect.top) / (vh * 0.62);
      // Guarantee full 100% illumination when scrolled to the bottom on any monitor height
      const remaining = Math.max(
        0,
        document.documentElement.scrollHeight - vh - window.scrollY
      );
      const pBottom = remaining < 160 ? 1 - remaining / 160 : 0;
      const progress = Math.max(0, Math.min(1, Math.max(pPos, pBottom)));

      applyProgress(progress);
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  const scrollToTop = () => {
    if (document.documentElement.classList.contains('lenis-active')) {
      window.dispatchEvent(new Event('smooth-scroll-top'));
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-section-alt)] text-[var(--text-primary)] dark:bg-[#09090b] dark:text-[#f4f4f5] transition-colors duration-300">
      {/* Editorial Interactive ASCII Portrait + 3D Tech Stack Crown Band */}
      <div ref={showcaseRef} className="mx-auto max-w-[1320px] px-6 py-20 lg:px-8 lg:py-24">
        <div
          data-reveal
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(420px,480px)_minmax(0,1fr)] lg:gap-8"
        >
          {/* Left: Scroll-Scrubbed Luminous Editorial Statement */}
          <div className="text-center lg:text-left">
            <h2 className="text-[32px] sm:text-[38px] lg:text-[36px] xl:text-[42px] font-medium leading-[1.12] tracking-[-0.035em]">
              <span
                ref={line1Ref}
                className="scroll-lit-line inline-block whitespace-nowrap"
              >
                {t('Desain Terencana.', 'Thoughtful Design.')}
              </span>
              <br />
              <span ref={line2Ref} className="scroll-lit-line inline-block">
                {t('Pengalaman', 'Meaningful')}
              </span>
              <br />
              <span ref={line3Ref} className="scroll-lit-accent inline-block">
                {t('Bermakna.', 'Experiences.')}
              </span>
            </h2>
          </div>

          {/* Center: Theme-Adaptive Interactive ASCII Portrait + Orbiting Tech Stack Crown */}
          <div className="flex flex-col items-center">
            <AsciiFaceCanvas />
          </div>

          {/* Right: Concise Narrative + Outlined Pill CTA */}
          <div className="flex flex-col items-center text-center lg:items-start lg:pl-2 lg:text-left">
            <p className="max-w-sm text-[15px] leading-[1.65] text-[var(--text-secondary)]">
              {t(
                'Saya pengembang web fullstack dan perancang antarmuka yang fokus mengubah ide menjadi produk digital yang intuitif, cepat, dan nyaman dipakai — dari prototipe Figma hingga kode produksi.',
                "I'm a fullstack web developer and interface designer focused on turning ideas into intuitive, fast, and reliable digital products — from Figma prototypes to production code."
              )}
            </p>

            <Link
              href="#contact"
              className="group mt-7 inline-flex items-center gap-3.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)]/70 py-2 pr-2.5 pl-5 text-[14px] font-normal text-[var(--text-primary)] transition-[border-color,background-color,transform] duration-300 ease-[var(--ease-out)] hover:border-[var(--accent)] hover:bg-[var(--bg-card)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] dark:border-white/20 dark:bg-white/[0.02] dark:text-white dark:hover:border-[#f97316]/75 dark:hover:bg-white/[0.06]"
            >
              <span>{t('Hubungi Saya', 'Get in Touch')}</span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-raised)] text-[var(--text-primary)] transition-[transform,border-color,background-color,color] duration-300 ease-[var(--ease-out)] group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-contrast)] dark:border-white/15 dark:bg-white/[0.05] dark:text-white">
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Compact Studio Navigation & Meta Footer */}
      <div className="border-t border-[var(--border-hairline)]">
        <div data-reveal className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand column */}
            <div className="md:col-span-5 space-y-4">
              <Link
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTop();
                }}
                className="inline-flex items-center gap-2 text-[var(--text-primary)] rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <img
                  src="/assets/images/tree-logo.png"
                  alt=""
                  aria-hidden="true"
                  width={20}
                  height={20}
                  className="h-5 w-5 object-contain dark:invert"
                />
                <span className="text-[17px] font-semibold leading-none tracking-[-0.02em]">
                  RafiKuy
                </span>
              </Link>

              <p className="max-w-xs text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                {t(
                  'Portofolio Adha Rafi Nurfaiz — pengembangan web fullstack dan perancangan antarmuka UI/UX dari Purwokerto.',
                  'Portfolio of Adha Rafi Nurfaiz — fullstack web engineering and UI/UX design from Purwokerto, Indonesia.'
                )}
              </p>

              <div className="flex items-center gap-2 pt-1">
                <a
                  href="https://github.com/AdhaRafi"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-muted)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
                <a
                  href="https://www.instagram.com/rafiiwow_"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-muted)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Navigation columns */}
            <div className="md:col-span-7 grid grid-cols-2 gap-8 sm:grid-cols-3">
              {NAV_COLUMNS.map((col) => (
                <div key={col.title} className="space-y-3">
                  <h3 className="text-[13px] font-medium text-[var(--text-primary)]">
                    {lang === 'en' ? col.titleEn : col.title}
                  </h3>
                  <ul className="space-y-2 text-[14px] text-[var(--text-secondary)]">
                    {col.links.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          className="transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[4px]"
                        >
                          {lang === 'en' ? item.labelEn : item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="space-y-3">
                <h3 className="text-[13px] font-medium text-[var(--text-primary)]">
                  {t('Tautan', 'Links')}
                </h3>
                <ul className="space-y-2 text-[14px] text-[var(--text-secondary)]">
                  <li>
                    <Link
                      href="/preview"
                      className="transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[4px]"
                    >
                      {t('Pratinjau 3D', '3D Preview')}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/admin"
                      className="transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[4px]"
                    >
                      {t('Panel admin', 'Admin panel')}
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={scrollToTop}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-left transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[4px]"
                    >
                      <span>{t('Kembali ke atas', 'Back to top')}</span>
                      <ArrowUp className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom meta bar */}
          <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-[var(--border-hairline)] pt-6 font-mono text-[12px] text-[var(--text-muted)] sm:flex-row sm:items-center">
            <p className="tabular-nums">© 2026 Adha Rafi Nurfaiz</p>
            <p>{t('Purwokerto, Jawa Tengah', 'Purwokerto, Central Java, ID')}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
