'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowUp, ArrowUpRight, Send } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import AsciiFaceCanvas from './AsciiFaceCanvas';
import HalftoneWordmark from './HalftoneWordmark';
import { GithubIcon, InstagramIcon } from './SocialIcons';

const FOOTER_LINKS = [
  { label: 'Proyek', labelEn: 'Projects', href: '#portfolio' },
  { label: 'Keahlian', labelEn: 'Skills', href: '#skills' },
  { label: 'Tentang', labelEn: 'About', href: '#about' },
  { label: 'Layanan', labelEn: 'Services', href: '#services' },
  { label: 'Kontak', labelEn: 'Contact', href: '#contact' },
  { label: 'Pratinjau 3D', labelEn: '3D Preview', href: '/preview' },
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
    let isNear = false;
    let maxScroll = 0;

    const measure = () => {
      const vh = window.innerHeight || 900;
      maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
    };

    const updateOnScroll = () => {
      rafId = 0;
      const rect = showcase.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      const pPos = (vh * 0.94 - rect.top) / (vh * 0.62);
      const remaining = Math.max(0, maxScroll - window.scrollY);
      const pBottom = remaining < 220 ? 1 - remaining / 220 : 0;
      const progress = Math.max(0, Math.min(1, Math.max(pPos, pBottom)));

      applyProgress(progress);
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateOnScroll);
      }
    };

    const onScroll = () => {
      if (isNear) scheduleUpdate();
    };

    const onResize = () => {
      measure();
      if (isNear) scheduleUpdate();
    };

    measure();
    updateOnScroll();

    const io = new IntersectionObserver(
      (entries) => {
        isNear = Boolean(entries[0]?.isIntersecting);
        if (isNear) scheduleUpdate();
      },
      { rootMargin: '200px 0px' }
    );
    io.observe(showcase);

    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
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
    <footer className="overflow-x-clip border-t border-[var(--border-hairline)] bg-[var(--bg-section-alt)] text-[var(--text-primary)] dark:bg-[#09090b] dark:text-[#f4f4f5] transition-colors duration-300">
      {/* 1. Editorial Interactive ASCII Portrait + 20-Icon 3D Tech Stack Crown Band */}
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

          {/* Center: Theme-Adaptive Interactive ASCII Portrait + Pure Tech Stack Crown */}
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

      {/* 2. Expressive Mixed-Type CTA Band + Tilted Squircle Button (aakashmehra.com inspired) */}
      <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-page)] dark:bg-[#09090b]">
        <div
          data-reveal
          className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-10 px-6 py-20 sm:py-24 lg:flex-row lg:items-center lg:px-10"
        >
          <div>
            <h2 className="leading-[0.95]">
              <span className="font-display-name block text-[42px] sm:text-[62px] lg:text-[78px] font-semibold tracking-[-0.045em] text-[var(--text-primary)]">
                {t('Mari bangun', "Let's build")}
              </span>
              <span className="font-script block pl-6 sm:pl-14 text-[46px] sm:text-[68px] lg:text-[84px] font-bold leading-[1.02] text-[var(--accent)]">
                {t('sesuatu yang berkesan.', 'something remarkable.')}
              </span>
            </h2>
          </div>

          <Link
            href="#contact"
            className="group inline-flex items-center gap-3 rounded-[28px] bg-[#09090b] px-7 py-4 sm:px-8 sm:py-5 text-[16px] sm:text-[18px] font-medium tracking-[-0.015em] text-white shadow-[0_18px_40px_-12px_rgba(9,9,11,0.42)] -rotate-[6deg] lg:-rotate-[10deg] transition-[transform,box-shadow,background-color] duration-[420ms] ease-[cubic-bezier(0.25,1,0.5,1)] hover:rotate-0 hover:scale-[1.05] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg-page)] dark:bg-white dark:text-[#09090b] dark:shadow-[0_20px_44px_-12px_rgba(0,0,0,0.75)] lg:mr-6"
          >
            <span>{t('Mulai proyek', 'Start a project')}</span>
            <ArrowUpRight
              className="h-5 w-5 transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:translate-x-1 group-hover:-translate-y-1"
              strokeWidth={2}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>

      {/* 3. Centered Single-Row Links + Top-Right Circular Social Buttons */}
      <div className="relative border-t border-[var(--border-hairline)] bg-[var(--bg-page)] dark:bg-[#09090b]">
        <div className="mx-auto max-w-[1320px] px-6 pt-12 pb-8 lg:px-10">
          {/* Desktop top-right circular social buttons (stacked cleanly below links on mobile) */}
          <div className="relative flex flex-col items-center gap-6">
            <nav
              aria-label={t('Navigasi footer', 'Footer navigation')}
              className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 text-[14px] font-medium text-[var(--text-secondary)]"
            >
              {FOOTER_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="py-1 transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[4px]"
                >
                  {lang === 'en' ? item.labelEn : item.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={scrollToTop}
                className="group inline-flex cursor-pointer items-center gap-1 py-1 transition-colors duration-150 hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[4px]"
              >
                <span>{t('Ke atas', 'Top')}</span>
                <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-out)] group-hover:-translate-y-0.5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </nav>

            <div className="flex items-center gap-2.5 lg:absolute lg:top-0 lg:right-0 lg:-translate-y-1.5">
              <a
                href="https://github.com/AdhaRafi"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Adha Rafi"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs transition-[transform,background-color,border-color,color] duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/rafiiwow_"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Adha Rafi"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs transition-[transform,background-color,border-color,color] duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <Link
                href="#contact"
                aria-label={t('Kirim pesan', 'Send a message')}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs transition-[transform,background-color,border-color,color] duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <Send className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />
              </Link>
            </div>

            <div className="space-y-1.5 text-center">
              <p className="text-[13px] text-[var(--text-secondary)]">
                {t(
                  '© 2026 Adha Rafi Nurfaiz. Hak cipta dilindungi.',
                  '© 2026 Adha Rafi Nurfaiz. All rights reserved.'
                )}
              </p>
              <p className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                {t('Purwokerto, Jawa Tengah · 2026', 'Purwokerto, Central Java · 2026')}
              </p>
            </div>
          </div>
        </div>

        {/* 4. Giant Edge-to-Edge Halftone Dot-Matrix Brand Wordmark ("rafikuy") */}
        <div className="pt-4">
          <HalftoneWordmark text="rafikuy" />
        </div>
      </div>
    </footer>
  );
}
