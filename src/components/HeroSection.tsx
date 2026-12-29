'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowDownRight,
  ArrowUpLeft,
  ArrowUpRight,
  Code2,
  FolderGit2,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { DEFAULT_PORTFOLIO_PROJECTS } from '@/data/projects';
import { HoverPill } from '@/components/ui/hover-pill';
import { LangToggle, useLang } from '@/lib/i18n';
import { GithubIcon, InstagramIcon } from './SocialIcons';
import ThemeToggle from './ThemeToggle';

function usePurwokertoTime() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('id-ID', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
          timeZone: 'Asia/Jakarta',
        }).format(new Date());
        setTime(`${formatted.replace('.', ':')} WIB`);
      } catch {
        setTime('');
      }
    };
    update();
    const id = window.setInterval(update, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

const ROW_HEIGHT = 50;

const HERO_WORKS = [
  {
    id: 'proj_antigravity_mcp',
    label: 'Antigravity MCP',
    tag: 'Open Source · ★ 101',
    tagEn: 'Open Source · ★ 101',
    count: '01',
    href: '#portfolio',
  },
  {
    id: 'proj_pasarnusa',
    label: 'PasarNusa',
    tag: 'Marketplace UMKM',
    tagEn: 'Artisan Marketplace',
    count: '02',
    href: '#portfolio',
  },
  {
    id: 'proj_kickflip',
    label: 'Kickflip 3D',
    tag: '3D WebGL · Three.js',
    tagEn: '3D WebGL · Three.js',
    count: '03',
    href: '#portfolio',
  },
  {
    id: 'proj_dunia_ikan',
    label: 'Dunia Ikan',
    tag: 'Live Railway App',
    tagEn: 'Live Railway App',
    count: '04',
    href: '#portfolio',
  },
  {
    id: 'proj_wengpixel',
    label: 'WengPixel AI',
    tag: 'Android · Gemini AI',
    tagEn: 'Android · ONNX AI',
    count: '05',
    href: '#portfolio',
  },
];

const STACK_MARKS = [
  { name: 'Next.js', logo: '/assets/logos/nextjs.svg', invert: true },
  { name: 'Figma', logo: '/assets/logos/figma.svg', invert: false },
  { name: 'GitHub', logo: '/assets/logos/github.svg', invert: true },
];

const PROFILE_FACTS = [
  {
    icon: GraduationCap,
    label: 'Pendidikan',
    labelEn: 'Education',
    value: 'SMK Telkom Purwokerto — PPLG',
    valueEn: 'SMK Telkom Purwokerto — Software Engineering',
  },
  {
    icon: Code2,
    label: 'Fokus utama',
    labelEn: 'Core focus',
    value: 'Laravel, Next.js, TypeScript & UI/UX',
    valueEn: 'Laravel, Next.js, TypeScript & UI/UX',
  },
  {
    icon: MapPin,
    label: 'Domisili',
    labelEn: 'Location',
    value: 'Purwokerto, Jawa Tengah',
    valueEn: 'Purwokerto, Central Java, ID',
  },
  {
    icon: FolderGit2,
    label: 'Open source',
    labelEn: 'Open source',
    value: '101★ GitHub — Antigravity MCP',
    valueEn: '101★ GitHub — Antigravity MCP',
  },
];

export default function HeroSection() {
  const { lang, t } = useLang();
  // Default active row 3 (index 2) matching the center-balanced active strip in Dribbble #27433577
  const [activeIdx, setActiveIdx] = useState(2);
  const localTime = usePurwokertoTime();

  return (
    <section id="home" className="border-b border-[var(--border-hairline)]">
      {/* Full-Viewport Editorial Split Hero (adapts seamlessly between Crisp White Light and Studio Dark) */}
      <div className="relative min-h-[100svh] lg:h-[100svh] lg:min-h-[620px] lg:max-h-[940px] w-full overflow-hidden bg-[var(--bg-page)] text-[var(--text-primary)] transition-colors duration-300">
        {/* Left Half: Seamless Monochrome Studio Portrait feathered into page ground */}
        <div
          aria-hidden="true"
          className="relative h-[54vh] min-h-[380px] w-full overflow-hidden bg-[#e5e7eb] dark:bg-[#d8d8dc] lg:absolute lg:inset-y-0 lg:left-0 lg:h-full lg:w-[53%]"
        >
          <img
            src="/assets/images/hero-dev.webp"
            alt="Potret monokrom Adha Rafi Nurfaiz"
            width={768}
            height={1024}
            fetchPriority="high"
            decoding="sync"
            className="h-full w-full object-cover object-[50%_34%] scale-[1.26] grayscale contrast-[1.38] brightness-[0.86] dark:contrast-[1.34] dark:brightness-[0.94]"
          />

          {/* Seamless right-edge dissolve into pure white (Light Mode desktop — preserves crisp face) */}
          <div
            className="pointer-events-none absolute inset-0 hidden lg:block dark:lg:hidden"
            style={{
              background:
                'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0) 56%, rgba(255,255,255,0.72) 82%, #ffffff 97%)',
            }}
          />

          {/* Seamless right-edge dissolve into #0c0c0e (Dark Mode desktop) */}
          <div
            className="pointer-events-none absolute inset-0 hidden dark:lg:block"
            style={{
              background:
                'linear-gradient(90deg, rgba(12,12,14,0.04) 0%, rgba(12,12,14,0) 44%, rgba(12,12,14,0.74) 76%, #0c0c0e 95%)',
            }}
          />

          {/* Seamless bottom dissolve for oversized display name + metadata (Light Mode — clears face/glasses) */}
          <div
            className="pointer-events-none absolute inset-0 dark:hidden"
            style={{
              background:
                'linear-gradient(0deg, #ffffff 0%, rgba(255,255,255,0.92) 15%, rgba(255,255,255,0.45) 28%, rgba(255,255,255,0) 46%)',
            }}
          />

          {/* Seamless bottom dissolve for oversized display name + metadata (Dark Mode) */}
          <div
            className="pointer-events-none absolute inset-0 hidden dark:block"
            style={{
              background:
                'linear-gradient(0deg, #0c0c0e 0%, rgba(12,12,14,0.82) 18%, rgba(12,12,14,0.2) 44%, rgba(12,12,14,0) 68%)',
            }}
          />
        </div>

        {/* Top-Left Organic Curved Dog-Ear Page Peel ("Tentang Saya ↘") */}
        <Link
          href="#about"
          className="group absolute top-0 left-0 z-30 block h-[116px] w-[124px] transition-transform duration-300 ease-[var(--ease-out)] hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316]"
        >
          <svg
            viewBox="0 0 124 116"
            fill="none"
            aria-hidden="true"
            className="h-full w-full overflow-visible"
          >
            <defs>
              <radialGradient id="peelSurface" cx="18%" cy="16%" r="92%">
                <stop offset="0%" stopColor="#32323a" />
                <stop offset="56%" stopColor="#16161b" />
                <stop offset="100%" stopColor="#09090b" />
              </radialGradient>
              <linearGradient id="peelLip" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.48)" />
                <stop offset="50%" stopColor="rgba(255,255,255,0.16)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.03)" />
              </linearGradient>
              <filter id="peelShadow" x="-20%" y="-20%" width="160%" height="160%">
                <feDropShadow dx="6" dy="8" stdDeviation="9" floodColor="#000000" floodOpacity="0.45" />
              </filter>
            </defs>

            <path
              d="M 0 0 L 112 0 C 98 16, 94 46, 92 74 C 91 84, 83 89, 71 89 C 43 89, 17 95, 0 110 Z"
              fill="url(#peelLip)"
              filter="url(#peelShadow)"
            />
            <path
              d="M 0 0 L 106 0 C 93 15, 89 44, 87 71 C 86 80, 79 84, 68 84 C 41 84, 16 90, 0 104 Z"
              fill="url(#peelSurface)"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1"
            />
          </svg>

          <div className="absolute top-4 left-4 flex flex-col text-[#f4f4f5]">
            <span className="text-[13px] font-normal leading-[1.2] tracking-[-0.01em]">
              {t('Tentang', 'About')}
            </span>
            <span className="inline-flex items-center gap-1 text-[13px] font-normal leading-[1.2] tracking-[-0.01em]">
              <span>{t('Saya', 'Me')}</span>
              <ArrowDownRight
                className="h-3.5 w-3.5 text-[#f97316] transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                strokeWidth={2}
                aria-hidden="true"
              />
            </span>
          </div>
        </Link>

        {/* Right Half: Karya (9) Stage + Glass Spotlight Rail + Vertical Fanned Trio + Curved Glass Bubble Arc */}
        <div className="relative z-20 flex flex-col justify-between px-6 pt-8 pb-12 sm:px-10 lg:ml-[48%] lg:h-full lg:w-[52%] lg:px-10 xl:px-12 lg:pt-9 lg:pb-7">
          {/* Top Row: Karya (9) + monochrome stack marks + ID/EN toggle */}
          <div className="flex flex-wrap items-start justify-between gap-4 enter-rise">
            <div className="flex items-start">
              <h2 className="text-[36px] sm:text-[42px] font-light leading-none tracking-[-0.03em] text-[var(--text-primary)]">
                {t('Karya', 'Works')}
              </h2>
              <span className="ml-1.5 mt-0.5 text-[13px] font-normal tabular-nums text-[var(--text-muted)]">
                ({DEFAULT_PORTFOLIO_PROJECTS.length})
              </span>
            </div>

            <div className="flex items-center gap-4 pt-1.5">
              <div className="hidden sm:flex items-center gap-4">
                {STACK_MARKS.map((mark) => (
                  <div
                    key={mark.name}
                    className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]"
                  >
                    <img
                      src={mark.logo}
                      alt=""
                      aria-hidden="true"
                      width={15}
                      height={15}
                      className={`h-[15px] w-[15px] object-contain ${
                        mark.invert ? 'dark:invert' : 'grayscale dark:brightness-125'
                      }`}
                    />
                    <span className="text-[13px] font-medium tracking-[-0.015em]">
                      {mark.name}
                    </span>
                  </div>
                ))}
              </div>

              <LangToggle
                showIcon
                className="!h-8 !px-3 !border-[var(--border-strong)] !bg-[var(--bg-card)]/80 hover:!border-[var(--accent-border)] hover:!text-[var(--accent)]"
              />
            </div>
          </div>

          {/* Middle Stage: Hairline List with Original Glass Spotlight Rail + Live Tag Reveal */}
          <div className="relative mt-5 mb-auto lg:mt-6 enter-rise-d1">
            <div className="relative border-t border-b border-[var(--border-hairline)]">
              {/* Gliding Glass Spotlight Rail with Glowing Ember Left Spine */}
              <div
                aria-hidden="true"
                style={{
                  height: `${ROW_HEIGHT}px`,
                  transform: `translate3d(0, ${activeIdx * ROW_HEIGHT}px, 0)`,
                }}
                className="work-glass-rail pointer-events-none absolute top-0 right-0 left-0 z-0 rounded-[10px] transition-transform duration-[420ms] ease-[var(--ease-out)] will-change-transform"
              >
                <span className="absolute top-2 bottom-2 left-0 w-[3px] rounded-r-full bg-gradient-to-b from-[#fbbf24] via-[#f97316] to-[#ea580c] shadow-[0_0_16px_rgba(249,115,22,0.75)]" />
              </div>

              <ul aria-label="Daftar karya unggulan" className="relative z-10">
                {HERO_WORKS.map((item, idx) => {
                  const isActive = activeIdx === idx;
                  return (
                    <li
                      key={item.id}
                      style={{ height: `${ROW_HEIGHT}px` }}
                      className="relative border-b border-[var(--border-hairline)] last:border-b-0"
                    >
                      <Link
                        href={item.href}
                        onMouseEnter={() => setActiveIdx(idx)}
                        onFocus={() => setActiveIdx(idx)}
                        className={`group relative flex h-full items-center justify-between gap-3 rounded-[10px] px-4 transition-colors duration-300 ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                          isActive
                            ? 'text-[var(--text-primary)]'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`truncate text-[16px] tracking-[-0.015em] transition-[transform,color] duration-300 ease-[var(--ease-out)] ${
                              isActive
                                ? 'translate-x-1.5 font-medium text-[var(--text-primary)]'
                                : 'translate-x-0 font-light text-[var(--text-secondary)] group-hover:translate-x-1'
                            }`}
                          >
                            {item.label}
                          </span>

                          <span
                            className={`hidden sm:inline-flex shrink-0 items-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-subtle)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--accent)] transition-[opacity,transform] duration-300 ease-[var(--ease-out)] ${
                              isActive
                                ? 'translate-x-1 opacity-100'
                                : 'pointer-events-none -translate-x-1.5 opacity-0'
                            }`}
                          >
                            {lang === 'en' ? item.tagEn : item.tag}
                          </span>
                        </div>

                        <div className="relative z-10 flex shrink-0 items-center gap-2.5">
                          <span
                            className={`font-mono text-[12px] tabular-nums transition-colors duration-300 ${
                              isActive ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'
                            }`}
                          >
                            {item.count}
                          </span>

                          <span
                            aria-hidden="true"
                            className={`inline-flex h-6 w-6 items-center justify-center rounded-full border transition-[transform,opacity,background-color,border-color,color] duration-300 ease-[var(--ease-out)] ${
                              isActive
                                ? 'scale-100 border-[var(--accent-border)] bg-[var(--accent-subtle)] text-[var(--accent)] opacity-100'
                                : 'scale-75 border-[var(--border-hairline)] bg-transparent text-[var(--text-muted)] opacity-0'
                            }`}
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                          </span>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Vertical Dark-White-Dark Fanned 3-Card Stack sitting cleanly below row 05 */}
            <div
              aria-hidden="true"
              className="pointer-events-none mt-3.5 hidden pr-4 lg:flex items-end justify-end"
            >
              {/* Card 1: Antigravity MCP 101★ banner */}
              <div
                className={`h-[114px] w-[82px] xl:h-[130px] xl:w-[92px] overflow-hidden rounded-[12px] border bg-[#121216] p-1.5 shadow-[0_22px_48px_rgba(0,0,0,0.72)] transition-[transform,border-color,opacity] duration-[520ms] ease-[var(--ease-out)] will-change-transform ${
                  activeIdx === 0
                    ? '-translate-y-3.5 -rotate-[5deg] scale-[1.03] z-30 border-[#f97316]/80 opacity-100'
                    : '-rotate-[9deg] z-10 border-white/15 opacity-92'
                }`}
              >
                <div className="relative h-full w-full overflow-hidden rounded-[8px] bg-[#0a0a0d]">
                  <img
                    src="/assets/images/antigravity-banner.webp"
                    alt=""
                    width={92}
                    height={130}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover opacity-90"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-10"
                    style={{
                      background:
                        'linear-gradient(0deg, rgba(10,10,13,0.95) 0%, rgba(234,88,12,0.18) 60%, transparent 100%)',
                    }}
                  />
                  <span className="absolute bottom-2 left-2 text-[9px] font-medium text-white">
                    MCP · 101★
                  </span>
                </div>
              </div>

              {/* Card 2: Live Dunia Ikan real screenshot in light framed card (middle contrast anchor) */}
              <div
                className={`-ml-4 h-[120px] w-[86px] xl:h-[136px] xl:w-[96px] overflow-hidden rounded-[12px] border border-black/10 bg-white p-1.5 text-[#09090b] shadow-[0_24px_50px_rgba(0,0,0,0.72)] transition-[transform,box-shadow] duration-[520ms] ease-[var(--ease-out)] will-change-transform ${
                  activeIdx === 2 || activeIdx === 3 || activeIdx === 4
                    ? '-translate-y-4 rotate-[1deg] scale-[1.03] z-30 ring-1 ring-[#f97316]'
                    : 'rotate-[2.5deg] z-20'
                }`}
              >
                <div className="relative h-full w-full overflow-hidden rounded-[8px] bg-[#f4f4f5]">
                  <img
                    src={
                      activeIdx === 2
                        ? '/assets/images/projects/kickflip-live.webp'
                        : activeIdx === 4
                        ? '/assets/images/projects/wengpixel-home.webp'
                        : '/assets/images/projects/dunia-ikan-live.webp'
                    }
                    alt=""
                    width={96}
                    height={136}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-9"
                    style={{
                      background:
                        'linear-gradient(0deg, rgba(14,14,16,0.88) 0%, transparent 100%)',
                    }}
                  />
                  <span className="absolute bottom-1.5 left-2 text-[9px] font-medium text-white">
                    {activeIdx === 2
                      ? 'Kickflip 3D'
                      : activeIdx === 4
                      ? 'WengPixel'
                      : 'Dunia Ikan'}
                  </span>
                </div>
              </div>

              {/* Card 3: PasarNusa real screenshot card */}
              <div
                className={`-ml-4 h-[116px] w-[82px] xl:h-[132px] xl:w-[92px] overflow-hidden rounded-[12px] border bg-[#121216] p-1.5 shadow-[0_22px_48px_rgba(0,0,0,0.72)] transition-[transform,border-color,opacity] duration-[520ms] ease-[var(--ease-out)] will-change-transform ${
                  activeIdx === 1
                    ? '-translate-y-3.5 rotate-[5deg] scale-[1.03] z-30 border-[#f97316]/80 opacity-100'
                    : 'rotate-[9deg] z-20 border-white/15 opacity-92'
                }`}
              >
                <div className="relative h-full w-full overflow-hidden rounded-[8px] bg-[#0a0a0d]">
                  <img
                    src="/assets/images/Pasarnusa.webp"
                    alt=""
                    width={92}
                    height={132}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-left-top opacity-90"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-10"
                    style={{
                      background:
                        'linear-gradient(0deg, rgba(10,10,13,0.95) 0%, transparent 100%)',
                    }}
                  />
                  <span className="absolute bottom-2 left-2 text-[9px] font-medium text-white">
                    PasarNusa
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom-Right Curved Semicircular 3D Glass Bubble Constellation */}
          <div className="flex items-end justify-between gap-4 pt-6 lg:justify-end lg:pt-4">
            {/* Mobile compact metadata */}
            <div className="space-y-3 lg:hidden">
              <div>
                <p className="text-[10px] tracking-[0.06em] uppercase text-[var(--text-muted)]">
                  {t('Ketersediaan', 'Availability')}
                </p>
                <p className="mt-1 whitespace-nowrap text-[13px] font-normal text-[var(--text-primary)]">
                  {t('Tersedia sekarang', 'Available now')}
                </p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.06em] uppercase text-[var(--text-muted)]">
                  {t('Lokasi', 'Location')}
                </p>
                <p className="mt-0.5 text-[13px] text-[var(--text-primary)]">
                  Purwokerto, Indonesia
                  {localTime && (
                    <span className="ml-1.5 font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                      · {localTime}
                    </span>
                  )}
                </p>
              </div>
            </div>

            {/* Exact Polar-Orbit 3D Glass Bubble Cluster (Crystal White in Light, Smoked Obsidian in Dark) */}
            <div className="relative h-[164px] w-[176px] shrink-0 enter-rise-d2">
              <a
                href="https://github.com/AdhaRafi"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Adha Rafi"
                style={{ left: '22px', top: '108px', animationDelay: '-0.4s' }}
                className="studio-orb orb-breathe absolute inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-primary)] transition-[transform,border-color,box-shadow,background] duration-300 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:scale-[1.07] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <GithubIcon className="h-4 w-4" />
              </a>

              <a
                href="https://www.instagram.com/rafiiwow_"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Adha Rafi"
                style={{ left: '27px', top: '54px', animationDelay: '-1.9s' }}
                className="studio-orb orb-breathe absolute inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-primary)] transition-[transform,border-color,box-shadow,background] duration-300 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:scale-[1.07] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>

              <Link
                href="#portfolio"
                aria-label="Lihat semua proyek"
                style={{ left: '65px', top: '14px', animationDelay: '-3.4s' }}
                className="studio-orb orb-breathe absolute inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-primary)] transition-[transform,border-color,box-shadow,background] duration-300 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:scale-[1.07] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <FolderGit2 className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>

              <div style={{ left: '119px', top: '5px', animationDelay: '-4.9s' }} className="orb-breathe absolute">
                <ThemeToggle className="studio-orb !h-10 !w-10 !rounded-full !border-black/18 !text-[var(--text-primary)] dark:!border-white/18 dark:!text-[#e4e4e7] transition-[transform,border-color,box-shadow] duration-300 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:scale-[1.07]" />
              </div>

              <Link
                href="#contact"
                style={{ left: '72px', top: '56px', animationDelay: '-2.6s' }}
                className="studio-orb-lg orb-breathe group absolute inline-flex h-[104px] w-[104px] flex-col items-center justify-center rounded-full p-3 text-center text-[var(--text-primary)] transition-[transform,border-color,box-shadow,background] duration-300 ease-[var(--ease-out)] hover:-translate-y-1 hover:scale-[1.04] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <span className="text-[14px] font-normal leading-[1.18] tracking-[-0.015em]">
                  {t('Hubungi', 'Contact')}
                </span>
                <span className="inline-flex items-center gap-1 text-[14px] font-normal leading-[1.18] tracking-[-0.015em]">
                  <span>{t('Saya', 'Me')}</span>
                  <ArrowUpLeft
                    className="h-3.5 w-3.5 text-[var(--accent)] transition-transform duration-300 ease-[var(--ease-out)] group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Sculpted Editorial Display Name (Inter Tight: tall upright Light line 1 + bold slanted Italic line 2) */}
        <div className="pointer-events-none absolute inset-x-0 top-[33vh] z-20 px-6 sm:px-10 lg:top-auto lg:bottom-[70px] lg:left-[18%] xl:left-[21%] lg:right-auto lg:px-0 enter-rise">
          <h1 className="font-display-name leading-[0.86] text-[#09090b] drop-shadow-[0_2px_18px_rgba(255,255,255,0.9)] dark:text-white dark:drop-shadow-[0_14px_40px_rgba(0,0,0,0.6)]">
            <span className="block font-light not-italic tracking-[-0.04em] text-[44px] pl-8 sm:pl-20 sm:text-[74px] lg:pl-28 lg:text-[86px] xl:pl-36 xl:text-[98px]">
              Adha
            </span>
            <span className="block font-semibold italic tracking-[-0.045em] text-[44px] sm:text-[74px] lg:text-[86px] xl:text-[98px]">
              Rafi Nurfaiz
            </span>
          </h1>
        </div>

        {/* Desktop Bottom-Left & Bottom-Center Metadata Strip */}
        <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 hidden lg:flex items-end px-10">
          <div className="w-[36%]">
            <p className="text-[10px] font-normal tracking-[0.06em] uppercase text-[var(--text-muted)]">
              {t('Ketersediaan', 'Availability')}
            </p>
            <p className="mt-1 text-[12px] font-normal text-[var(--text-primary)]">
              {t('Tersedia sekarang', 'Available now')}
            </p>
          </div>
          <div className="w-[32%] text-center">
            <p className="text-[10px] font-normal tracking-[0.06em] uppercase text-[var(--text-muted)]">
              {t('Lokasi', 'Location')}
            </p>
            <p className="mt-1 text-[12px] font-normal text-[var(--text-primary)]">
              Purwokerto, Indonesia
              {localTime && (
                <span className="ml-1.5 font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                  · {localTime}
                </span>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Grounded About Profile Band (01 / Tentang) */}
      <div
        id="about"
        className="scroll-mt-16 border-t border-[var(--border-hairline)] bg-[var(--bg-section-alt)]"
      >
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div data-reveal className="lg:col-span-4 space-y-4">
              <p className="font-mono text-[12px] tabular-nums text-[var(--accent)]">
                {t('01 / Tentang', '01 / About')}
              </p>
              <h2 className="text-[28px] sm:text-[32px] font-medium leading-[1.28] tracking-[-0.02em] text-[var(--text-primary)]">
                {lang === 'en' ? (
                  <>
                    <HoverPill>Fullstack</HoverPill> web developer and interface designer
                  </>
                ) : (
                  <>
                    Pengembang web <HoverPill>fullstack</HoverPill> dan perancang antarmuka
                  </>
                )}
              </h2>
              <p className="font-mono text-[12px] text-[var(--text-muted)]">
                RafiKuy · 7.42°S 109.24°E
              </p>
            </div>

            <div data-reveal data-delay="1" className="lg:col-span-8 space-y-8">
              <p className="max-w-[42rem] text-[15px] leading-[1.65] text-[var(--text-secondary)]">
                {t(
                  'Saya Adha Rafi Nurfaiz, siswa aktif jurusan Pengembangan Perangkat Lunak dan Gim (PPLG) di SMK Telkom Purwokerto. Pekerjaan saya berfokus pada pembangunan aplikasi web fullstack dengan Laravel, Next.js, React, TypeScript, PHP, PostgreSQL, dan MySQL, perancangan sistem antarmuka di Figma, serta kontribusi proyek open source di GitHub.',
                  "I'm Adha Rafi Nurfaiz, a Software & Game Engineering student at SMK Telkom Purwokerto. I focus on building fullstack web applications with Laravel, Next.js, React, TypeScript, PHP, PostgreSQL, and MySQL, crafting clean interface systems in Figma, and shipping open-source projects on GitHub."
                )}
              </p>

              <div data-reveal-group className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {PROFILE_FACTS.map((fact) => {
                  const Icon = fact.icon;
                  return (
                    <div
                      key={fact.label}
                      className="surface-card motion-card group flex items-start gap-3 p-4"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center text-[var(--text-muted)] transition-colors duration-250 group-hover:text-[var(--accent)]">
                        <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[12px] text-[var(--text-muted)]">
                          {lang === 'en' ? fact.labelEn : fact.label}
                        </p>
                        <p className="mt-1 text-[14px] font-medium text-[var(--text-primary)]">
                          {lang === 'en' ? fact.valueEn : fact.value}
                        </p>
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
