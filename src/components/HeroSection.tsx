'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowDownRight,
  ArrowUpLeft,
  Code2,
  FolderGit2,
  GraduationCap,
  MapPin,
  Trophy,
} from 'lucide-react';
import { DEFAULT_PORTFOLIO_PROJECTS } from '@/data/projects';
import { GithubIcon, InstagramIcon } from './SocialIcons';
import ThemeToggle from './ThemeToggle';

const ROW_HEIGHT = 48;

const HERO_WORKS = [
  { id: 'proj_antigravity_mcp', label: 'Antigravity MCP', count: '01', href: '#portfolio' },
  { id: 'proj_pasarnusa', label: 'PasarNusa', count: '02', href: '#portfolio' },
  { id: 'proj_kickflip', label: 'Kickflip 3D', count: '03', href: '#portfolio' },
  { id: 'proj_dunia_ikan', label: 'Dunia Ikan', count: '04', href: '#portfolio' },
  { id: 'proj_wengpixel', label: 'WengPixel AI', count: '05', href: '#portfolio' },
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
    value: 'SMK Telkom Purwokerto — PPLG',
  },
  {
    icon: Code2,
    label: 'Fokus utama',
    value: 'Web fullstack, Next.js & UI/UX',
  },
  {
    icon: MapPin,
    label: 'Domisili',
    value: 'Purwokerto, Jawa Tengah',
  },
  {
    icon: Trophy,
    label: 'Prestasi',
    value: 'Juara 1 POCO Extreme League S3',
  },
];

export default function HeroSection() {
  // Default active row 3 (index 2) matching the center-balanced active strip in Dribbble #27433577
  const [activeIdx, setActiveIdx] = useState(2);

  return (
    <section id="home" className="border-b border-[var(--border-hairline)]">
      {/* Full-Viewport Editorial Split Hero (Dribbble #27433577 architecture) */}
      <div className="relative min-h-[100svh] lg:h-[100svh] lg:min-h-[680px] lg:max-h-[940px] w-full overflow-hidden bg-[#0c0c0e] text-[#f4f4f5]">
        {/* Left Half: Seamless Monochrome Studio Portrait feathered into #0c0c0e */}
        <div
          aria-hidden="true"
          className="relative h-[54vh] min-h-[380px] w-full overflow-hidden bg-[#d8d8dc] lg:absolute lg:inset-y-0 lg:left-0 lg:h-full lg:w-[53%]"
        >
          <img
            src="/assets/images/hero-dev.jpg"
            alt="Potret monokrom Adha Rafi Nurfaiz"
            width={768}
            height={1024}
            fetchPriority="high"
            className="h-full w-full object-cover object-[50%_34%] scale-[1.26] grayscale contrast-[1.34] brightness-[0.94]"
          />

          {/* Seamless right-edge dissolve into #0c0c0e (desktop) */}
          <div
            className="pointer-events-none absolute inset-0 hidden lg:block"
            style={{
              background:
                'linear-gradient(90deg, rgba(12,12,14,0.04) 0%, rgba(12,12,14,0) 44%, rgba(12,12,14,0.74) 76%, #0c0c0e 95%)',
            }}
          />

          {/* Seamless bottom dissolve for oversized white display name + metadata */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(0deg, #0c0c0e 0%, rgba(12,12,14,0.82) 18%, rgba(12,12,14,0.2) 44%, rgba(12,12,14,0) 68%)',
            }}
          />
        </div>

        {/* Top-Left Organic Curved Dog-Ear Page Peel ("Tentang Saya ↘") */}
        <Link
          href="#about"
          aria-label="Buka bagian Tentang Saya"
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
              Tentang
            </span>
            <span className="inline-flex items-center gap-1 text-[13px] font-normal leading-[1.2] tracking-[-0.01em]">
              <span>Saya</span>
              <ArrowDownRight
                className="h-3.5 w-3.5 text-[#f97316] transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                strokeWidth={2}
                aria-hidden="true"
              />
            </span>
          </div>
        </Link>

        {/* Right Half: Karya (9) Stage + Gliding Liquid-Glass Ember Pill + Vertical Fanned Trio + Curved Glass Bubble Arc */}
        <div className="relative z-20 flex flex-col justify-between px-6 pt-8 pb-12 sm:px-10 lg:ml-[48%] lg:h-full lg:w-[52%] lg:px-10 xl:px-12 lg:pt-11 lg:pb-8">
          {/* Top Row: Karya (9) + monochrome stack marks */}
          <div className="flex flex-wrap items-start justify-between gap-4 enter-rise">
            <div className="flex items-start">
              <h2 className="text-[36px] sm:text-[42px] font-light leading-none tracking-[-0.03em] text-white">
                Karya
              </h2>
              <span className="ml-1.5 mt-0.5 text-[13px] font-normal tabular-nums text-[#8e8e93]">
                ({DEFAULT_PORTFOLIO_PROJECTS.length})
              </span>
            </div>

            <div className="flex items-center gap-5 pt-2.5">
              {STACK_MARKS.map((mark) => (
                <div
                  key={mark.name}
                  className="inline-flex items-center gap-1.5 text-[#d4d4d8]/85"
                >
                  <img
                    src={mark.logo}
                    alt=""
                    aria-hidden="true"
                    width={15}
                    height={15}
                    className={`h-[15px] w-[15px] object-contain ${
                      mark.invert ? 'invert' : 'grayscale brightness-125'
                    }`}
                  />
                  <span className="text-[13px] font-medium tracking-[-0.015em]">
                    {mark.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Middle Stage: Hairline List with Smooth Gliding Liquid-Glass Ember Bar */}
          <div className="relative mt-6 mb-auto lg:mt-8 enter-rise-d1">
            <div className="relative border-t border-b border-white/[0.09]">
              {/* Silky GPU-accelerated gliding frosted-glass ember highlight pill */}
              <div
                aria-hidden="true"
                style={{
                  height: `${ROW_HEIGHT}px`,
                  transform: `translate3d(0, ${activeIdx * ROW_HEIGHT}px, 0)`,
                }}
                className="ember-glass-bar pointer-events-none absolute top-0 right-0 left-0 z-0 rounded-[8px] transition-transform duration-[460ms] ease-[var(--ease-out)] will-change-transform"
              />

              <ul aria-label="Daftar karya unggulan" className="relative z-10">
                {HERO_WORKS.map((item, idx) => {
                  const isActive = activeIdx === idx;
                  const tickerText = `${item.label}  →  ${item.label}  →  ${item.label}  →  ${item.label}  →  `;
                  return (
                    <li
                      key={item.id}
                      style={{ height: `${ROW_HEIGHT}px` }}
                      className="relative border-b border-white/[0.08] last:border-b-0"
                    >
                      <Link
                        href={item.href}
                        onMouseEnter={() => setActiveIdx(idx)}
                        onFocus={() => setActiveIdx(idx)}
                        className={`group relative flex h-full items-center justify-between gap-4 rounded-[8px] px-3.5 transition-colors duration-300 ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316] ${
                          isActive ? 'text-white' : 'text-[#d4d4d8] hover:text-white'
                        }`}
                      >
                        {isActive ? (
                          <div className="ticker-mask relative flex min-w-0 flex-1 items-center overflow-hidden pr-3">
                            <div className="animate-ticker-glide whitespace-nowrap text-[16px] font-normal italic tracking-[-0.01em] text-white">
                              <span className="pr-3">{tickerText}</span>
                              <span aria-hidden="true" className="pr-3">
                                {tickerText}
                              </span>
                            </div>
                          </div>
                        ) : (
                          <span className="truncate text-[16px] font-light tracking-[-0.01em] transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-1">
                            {item.label}
                          </span>
                        )}

                        <span
                          className={`relative z-10 shrink-0 text-[13px] tabular-nums transition-colors duration-300 ${
                            isActive
                              ? 'font-medium text-white'
                              : 'font-normal text-[#71717a]'
                          }`}
                        >
                          {item.count}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Vertical Dark-White-Dark Fanned 3-Card Stack with fluid choreography */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[56px] -bottom-[54px] z-20 hidden lg:flex items-end"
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
                    src="/assets/images/antigravity-banner.jpg"
                    alt=""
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
                className={`-ml-4 h-[120px] w-[86px] xl:h-[136px] xl:w-[96px] overflow-hidden rounded-[12px] border border-black/10 bg-[#fafaf9] p-1.5 text-[#141416] shadow-[0_24px_50px_rgba(0,0,0,0.72)] transition-[transform,box-shadow] duration-[520ms] ease-[var(--ease-out)] will-change-transform ${
                  activeIdx === 2 || activeIdx === 3 || activeIdx === 4
                    ? '-translate-y-4 rotate-[1deg] scale-[1.03] z-30 ring-1 ring-[#f97316]'
                    : 'rotate-[2.5deg] z-20'
                }`}
              >
                <div className="relative h-full w-full overflow-hidden rounded-[8px] bg-[#f4f4f5]">
                  <img
                    src={
                      activeIdx === 2
                        ? '/assets/images/projects/kickflip-live.png'
                        : activeIdx === 4
                        ? '/assets/images/projects/wengpixel-home.png'
                        : '/assets/images/projects/dunia-ikan-live.png'
                    }
                    alt=""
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
                    src="/assets/images/Pasarnusa.png"
                    alt=""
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

          {/* Bottom-Right Curved Semicircular Smoked-Glass 3D Bubble Constellation */}
          <div className="flex items-end justify-between gap-4 pt-6 lg:justify-end lg:pt-4">
            {/* Mobile compact metadata */}
            <div className="space-y-3 lg:hidden">
              <div>
                <p className="text-[10px] tracking-[0.06em] uppercase text-[#8e8e93]">
                  Ketersediaan
                </p>
                <p className="mt-1 inline-flex items-center gap-2 whitespace-nowrap text-[13px] font-normal text-white">
                  <span>Tersedia sekarang</span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#4ade80] shadow-[0_0_8px_#4ade80]"
                  />
                </p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.06em] uppercase text-[#8e8e93]">
                  Lokasi
                </p>
                <p className="mt-0.5 text-[13px] text-white">Purwokerto, Indonesia</p>
              </div>
            </div>

            {/* Exact Polar-Orbit Smoked-Glass 3D Bubble Cluster */}
            <div className="relative h-[164px] w-[176px] shrink-0">
              <a
                href="https://github.com/AdhaRafi"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Adha Rafi"
                style={{ left: '22px', top: '108px' }}
                className="studio-orb absolute inline-flex h-10 w-10 items-center justify-center rounded-full text-[#e4e4e7] transition-[transform,border-color,box-shadow,background] duration-300 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:scale-[1.07] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316]"
              >
                <GithubIcon className="h-4 w-4" />
              </a>

              <a
                href="https://www.instagram.com/rafiiwow_"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Adha Rafi"
                style={{ left: '27px', top: '54px' }}
                className="studio-orb absolute inline-flex h-10 w-10 items-center justify-center rounded-full text-[#e4e4e7] transition-[transform,border-color,box-shadow,background] duration-300 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:scale-[1.07] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>

              <Link
                href="#portfolio"
                aria-label="Lihat semua proyek"
                style={{ left: '65px', top: '14px' }}
                className="studio-orb absolute inline-flex h-10 w-10 items-center justify-center rounded-full text-[#e4e4e7] transition-[transform,border-color,box-shadow,background] duration-300 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:scale-[1.07] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316]"
              >
                <FolderGit2 className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>

              <div style={{ left: '119px', top: '5px' }} className="absolute">
                <ThemeToggle className="studio-orb !h-10 !w-10 !rounded-full !border-white/18 !text-[#e4e4e7] transition-[transform,border-color,box-shadow] duration-300 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:scale-[1.07]" />
              </div>

              <Link
                href="#contact"
                style={{ left: '72px', top: '56px' }}
                className="studio-orb-lg group absolute inline-flex h-[104px] w-[104px] flex-col items-center justify-center rounded-full p-3 text-center text-[#f4f4f5] transition-[transform,border-color,box-shadow,background] duration-300 ease-[var(--ease-out)] hover:-translate-y-1 hover:scale-[1.04] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316]"
              >
                <span className="text-[14px] font-normal leading-[1.18] tracking-[-0.015em]">
                  Hubungi
                </span>
                <span className="inline-flex items-center gap-1 text-[14px] font-normal leading-[1.18] tracking-[-0.015em]">
                  <span>Saya</span>
                  <ArrowUpLeft
                    className="h-3.5 w-3.5 text-[#f97316] transition-transform duration-300 ease-[var(--ease-out)] group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Sculpted Editorial Display Name (Plus Jakarta Sans, tight architectural rhythm like Dribbble Leslie / Alexander) */}
        <div className="pointer-events-none absolute inset-x-0 top-[34vh] z-20 px-6 sm:px-10 lg:top-auto lg:bottom-[82px] lg:left-[20%] xl:left-[23%] lg:right-auto lg:px-0">
          <h1 className="font-medium leading-[0.87] tracking-[-0.048em] text-white drop-shadow-[0_14px_40px_rgba(0,0,0,0.6)]">
            <span className="block text-[46px] sm:pl-16 sm:text-[68px] lg:pl-28 lg:text-[80px] xl:pl-36 xl:text-[92px]">
              Adha
            </span>
            <span className="block text-[46px] sm:text-[68px] lg:text-[80px] xl:text-[92px]">
              Rafi Nurfaiz
            </span>
          </h1>
        </div>

        {/* Desktop Bottom-Left & Bottom-Center Metadata Strip */}
        <div className="pointer-events-none absolute inset-x-0 bottom-7 z-20 hidden lg:flex items-end px-10">
          <div className="w-[36%]">
            <p className="text-[10px] font-normal tracking-[0.06em] uppercase text-[#8e8e93]">
              Ketersediaan
            </p>
            <p className="mt-1 inline-flex items-center gap-2 text-[12px] font-normal text-white">
              <span>Tersedia sekarang</span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#4ade80] shadow-[0_0_8px_#4ade80]"
              />
            </p>
          </div>
          <div className="w-[28%] text-center">
            <p className="text-[10px] font-normal tracking-[0.06em] uppercase text-[#8e8e93]">
              Lokasi
            </p>
            <p className="mt-1 text-[12px] font-normal text-white">
              Purwokerto, Indonesia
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
                01 / Tentang
              </p>
              <h2 className="text-[28px] sm:text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)]">
                Pengembang web fullstack dan perancang antarmuka
              </h2>
              <p className="font-mono text-[12px] text-[var(--text-muted)]">
                RafiKuy · 7.42°S 109.24°E
              </p>
            </div>

            <div data-reveal data-delay="1" className="lg:col-span-8 space-y-8">
              <p className="max-w-[42rem] text-[15px] leading-[1.65] text-[var(--text-secondary)]">
                Saya Adha Rafi Nurfaiz, siswa aktif jurusan Pengembangan Perangkat Lunak dan Gim
                (PPLG) di SMK Telkom Purwokerto. Pekerjaan saya berfokus pada pembangunan aplikasi
                web fullstack dengan Next.js, TypeScript, PHP, dan MySQL, perancangan sistem
                antarmuka di Figma, serta koordinasi strategi tim kompetitif Free Fire.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {PROFILE_FACTS.map((fact) => {
                  const Icon = fact.icon;
                  return (
                    <div
                      key={fact.label}
                      className="surface-card flex items-start gap-3 p-4"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center text-[var(--text-muted)]">
                        <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[12px] text-[var(--text-muted)]">
                          {fact.label}
                        </p>
                        <p className="mt-1 text-[14px] font-medium text-[var(--text-primary)]">
                          {fact.value}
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
