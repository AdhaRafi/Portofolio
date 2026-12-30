'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Send } from 'lucide-react';
import { LangToggle, useLang } from '@/lib/i18n';
import ThemeToggle from './ThemeToggle';
import { GithubIcon, InstagramIcon } from './SocialIcons';

const NAV_LINKS = [
  { num: '01', name: 'Tentang', nameEn: 'About', href: '#about', sectionId: 'about' },
  { num: '02', name: 'Keahlian', nameEn: 'Skills', href: '#skills', sectionId: 'skills' },
  { num: '03', name: 'Proyek', nameEn: 'Projects', href: '#portfolio', sectionId: 'portfolio' },
  { num: '04', name: 'Perjalanan', nameEn: 'Journey', href: '#experience', sectionId: 'experience' },
  { num: '05', name: 'Layanan', nameEn: 'Services', href: '#services', sectionId: 'services' },
  { num: '06', name: 'Pencapaian', nameEn: 'Achievements', href: '#achievements', sectionId: 'achievements' },
  { num: '07', name: 'Testimoni', nameEn: 'Testimonials', href: '#testimonials', sectionId: 'testimonials' },
  { num: '08', name: 'Kontak', nameEn: 'Contact', href: '#contact', sectionId: 'contact' },
] as const;

export default function Navbar() {
  const { lang, t } = useLang();
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [activeId, setActiveId] = useState<string>('about');
  const capsuleRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.sectionId);
    let rafId = 0;
    let visibleRef = false;
    let activeRef = 'about';
    let revealThreshold = 400;
    let maxScroll = 1;
    let sectionOffsets: Array<{ id: string; top: number }> = [];

    const measureLayout = () => {
      const aboutEl = document.getElementById('about');
      revealThreshold = aboutEl
        ? Math.max(180, aboutEl.offsetTop - 180)
        : window.innerHeight * 0.65;
      maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      sectionOffsets = [];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          sectionOffsets.push({
            id,
            top: el.getBoundingClientRect().top + window.scrollY,
          });
        }
      }
    };

    const updateOnScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      const shouldShow = y >= revealThreshold;
      if (shouldShow !== visibleRef) {
        visibleRef = shouldShow;
        setVisible(shouldShow);
        if (!shouldShow) setExpanded(false);
      }

      if (!shouldShow) return;

      if (progressBarRef.current) {
        const p = Math.min(1, Math.max(0, y / maxScroll));
        progressBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }

      const probeDocY = y + window.innerHeight * 0.34;
      let current = 'about';
      for (let i = 0; i < sectionOffsets.length; i++) {
        if (sectionOffsets[i].top <= probeDocY) {
          current = sectionOffsets[i].id;
        }
      }
      if (current !== activeRef) {
        activeRef = current;
        setActiveId(current);
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(updateOnScroll);
    };

    const onResize = () => {
      measureLayout();
      schedule();
    };

    measureLayout();
    updateOnScroll();

    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('hashchange', schedule);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('hashchange', schedule);
    };
  }, []);

  // Close expanded capsule on Escape or clicking outside
  useEffect(() => {
    if (!expanded) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpanded(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!capsuleRef.current?.contains(event.target as Node)) {
        setExpanded(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [expanded]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = capsuleRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const activeLink =
    NAV_LINKS.find((l) => l.sectionId === activeId) ?? NAV_LINKS[0];

  return (
    <header
      aria-hidden={!visible}
      inert={!visible}
      className={`fixed top-4 right-0 left-0 z-40 flex justify-center px-4 pointer-events-none transition-[transform,opacity] duration-300 ease-[var(--ease-out)] ${
        visible
          ? 'translate-y-0 scale-100 opacity-100'
          : '-translate-y-4 scale-[0.97] opacity-0'
      }`}
    >
      <div
        ref={capsuleRef}
        onPointerMove={handlePointerMove}
        className={`nav-capsule overflow-hidden w-full max-w-[540px] transition-[border-radius,box-shadow] duration-300 ease-[var(--ease-out)] ${
          visible ? 'pointer-events-auto' : 'pointer-events-none'
        } ${expanded ? 'rounded-[26px]' : 'rounded-[36px]'}`}
      >
        {/* Top Compact Capsule Row */}
        <div className="relative z-10 flex h-[60px] items-center justify-between gap-2 px-3 sm:px-4">
          {/* Left: Minimal Brand Mark (no face avatar) + ADHA RAFI */}
          <Link
            href="#home"
            tabIndex={visible ? 0 : -1}
            onClick={() => setExpanded(false)}
            className="group inline-flex min-w-0 items-center gap-2 rounded-full py-1 pl-1.5 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <img
              src="/assets/images/tree-logo-sm.webp"
              alt=""
              aria-hidden="true"
              width={18}
              height={18}
              loading="lazy"
              decoding="async"
              className="h-[18px] w-[18px] shrink-0 object-contain dark:invert transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-110"
            />
            <span className="truncate text-[13px] font-semibold uppercase tracking-[0.04em] text-[var(--text-primary)] transition-[letter-spacing,color] duration-300 ease-[var(--ease-out)] group-hover:tracking-[0.13em] group-hover:text-[var(--accent)]">
              <span className="hidden sm:inline">Adha Rafi</span>
              <span className="sm:hidden">RafiKuy</span>
            </span>
          </Link>

          {/* Center: Clean Active Section Pill (no decorative dot) */}
          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-label={t(
              `Bagian aktif: ${activeLink.name}. Klik untuk membuka daftar menu`,
              `Active section: ${activeLink.nameEn}. Click to toggle menu`
            )}
            className="hidden sm:inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-raised)]/70 px-3 text-[11px] font-mono text-[var(--text-secondary)] transition-[border-color,color,background-color] duration-200 hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <span className="tabular-nums text-[var(--accent)]">
              {activeLink.num}
            </span>
            <span className="font-sans text-[12px] font-medium text-[var(--text-primary)]">
              {lang === 'en' ? activeLink.nameEn : activeLink.name}
            </span>
          </button>

          {/* Right: Clean Circular Controls (Lang, Contact, Theme, Morphing Menu) */}
          <div className="flex shrink-0 items-center gap-1">
            <LangToggle
              tabIndex={visible ? 0 : -1}
              className="!h-9 !w-9 !px-0 !border-transparent !bg-transparent hover:!bg-[var(--accent-subtle)] hover:!text-[var(--accent)]"
            />

            <Link
              href="#contact"
              tabIndex={visible ? 0 : -1}
              onClick={() => setExpanded(false)}
              aria-label={t('Lompat ke bagian Kontak', 'Jump to Contact')}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] transition-[background-color,color,transform] duration-200 ease-[var(--ease-out)] hover:bg-[var(--accent-subtle)] hover:text-[var(--accent)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <Send className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />
            </Link>

            <ThemeToggle
              tabIndex={visible ? 0 : -1}
              className="!h-9 !w-9 !rounded-full !border-transparent !bg-transparent hover:!bg-[var(--accent-subtle)] hover:!text-[var(--accent)]"
            />

            <button
              type="button"
              tabIndex={visible ? 0 : -1}
              onClick={() => setExpanded((prev) => !prev)}
              aria-label={
                expanded
                  ? t('Tutup menu navigasi', 'Close navigation menu')
                  : t('Buka menu navigasi', 'Open navigation menu')
              }
              aria-expanded={expanded}
              className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-[background-color,color,transform] duration-200 ease-[var(--ease-out)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                expanded
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                  : 'text-[var(--text-primary)] hover:bg-[var(--accent-subtle)] hover:text-[var(--accent)]'
              }`}
            >
              <span className="relative flex h-3.5 w-4 flex-col items-center justify-center">
                <span
                  className={`absolute h-[1.75px] w-4 rounded-full bg-current transition-transform duration-300 ease-[var(--ease-out)] ${
                    expanded ? 'rotate-45' : '-translate-y-[4px]'
                  }`}
                />
                <span
                  className={`absolute h-[1.75px] w-4 rounded-full bg-current transition-[opacity,transform] duration-200 ${
                    expanded ? 'scale-x-0 opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`absolute h-[1.75px] w-4 rounded-full bg-current transition-transform duration-300 ease-[var(--ease-out)] ${
                    expanded ? '-rotate-45' : 'translate-y-[4px]'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Morphing Collapsible Menu Inside the Same Floating Capsule */}
        <div
          aria-hidden={!expanded}
          inert={!expanded}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-out)] ${
            expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <nav
              aria-label="Navigasi utama"
              className="relative z-10 border-t border-[var(--border-hairline)] px-3 pt-3 pb-3.5 sm:px-4"
            >
              <ul className="grid grid-cols-2 gap-1.5">
                {NAV_LINKS.map((link, idx) => {
                  const isActive = activeId === link.sectionId;
                  return (
                    <li
                      key={link.sectionId}
                      style={{
                        transitionDelay: expanded ? `${idx * 24}ms` : '0ms',
                      }}
                      className={`transition-[transform,opacity] duration-300 ease-[var(--ease-out)] ${
                        expanded
                          ? 'translate-y-0 opacity-100'
                          : '-translate-y-1.5 opacity-0'
                      }`}
                    >
                      <Link
                        href={link.href}
                        tabIndex={expanded && visible ? 0 : -1}
                        onClick={() => {
                          setActiveId(link.sectionId);
                          setExpanded(false);
                        }}
                        className={`group flex h-10 items-center justify-between rounded-[12px] px-3 transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                          isActive
                            ? 'bg-[var(--accent-subtle)] text-[var(--accent)]'
                            : 'text-[var(--text-secondary)] hover:bg-[var(--bg-raised)]/80 hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span
                            className={`font-mono text-[11px] tabular-nums ${
                              isActive
                                ? 'text-[var(--accent)]'
                                : 'text-[var(--text-muted)]'
                            }`}
                          >
                            {link.num}
                          </span>
                          <span
                            className={`truncate text-[14px] ${
                              isActive ? 'font-medium' : 'font-normal'
                            }`}
                          >
                            {lang === 'en' ? link.nameEn : link.name}
                          </span>
                        </span>
                        <ArrowUpRight
                          className={`h-3.5 w-3.5 shrink-0 transition-[transform,opacity] duration-200 ${
                            isActive
                              ? 'opacity-100 text-[var(--accent)]'
                              : 'opacity-0 -translate-x-1 group-hover:translate-x-0 group-hover:opacity-70'
                          }`}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {/* Compact Capsule Status & Social Strip */}
              <div className="mt-3 flex items-center justify-between border-t border-[var(--border-hairline)] pt-2.5 px-1">
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  {t('Tersedia · Purwokerto', 'Available · Purwokerto')}
                </span>

                <div className="flex items-center gap-1.5">
                  <a
                    href="https://github.com/AdhaRafi"
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={expanded && visible ? 0 : -1}
                    aria-label="GitHub Adha Rafi"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-muted)] transition-colors duration-150 hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)]"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://www.instagram.com/rafiiwow_"
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={expanded && visible ? 0 : -1}
                    aria-label="Instagram Adha Rafi"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-muted)] transition-colors duration-150 hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)]"
                  >
                    <InstagramIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </nav>
          </div>
        </div>

        {/* Ultra-Subtle Bottom Scroll Progress Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-[1.5px] bg-transparent"
        >
          <div
            ref={progressBarRef}
            style={{ transform: 'scaleX(0)' }}
            className="h-full origin-left bg-[var(--accent)]/75 will-change-transform"
          />
        </div>
      </div>
    </header>
  );
}
