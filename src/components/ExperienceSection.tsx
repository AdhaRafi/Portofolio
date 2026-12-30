'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, Briefcase, ChevronDown, GraduationCap } from 'lucide-react';
import { EDUCATION_DATA, EXPERIENCE_DATA, type TimelineItem } from '@/data/experience';
import { useLang } from '@/lib/i18n';

interface JourneyNode {
  id: string;
  step: string;
  track: 'education' | 'experience';
  shortLabel: string;
  shortLabelEn: string;
  item: TimelineItem;
}

// Chronological downward journey alternating strictly Right (01, 03, 05) -> Left (02, 04, 06)
const JOURNEY_FLOW: JourneyNode[] = [
  {
    id: 'sd-2016',
    step: '01',
    track: 'education',
    shortLabel: 'SD Islam Al-Azhar 39',
    shortLabelEn: 'Al-Azhar 39 Elementary',
    item: EDUCATION_DATA[2],
  },
  {
    id: 'smp-2022',
    step: '02',
    track: 'education',
    shortLabel: 'SMP Telkom Purwokerto',
    shortLabelEn: 'Telkom Junior High',
    item: EDUCATION_DATA[1],
  },
  {
    id: 'code-2023',
    step: '03',
    track: 'experience',
    shortLabel: 'Awal Pemrograman',
    shortLabelEn: 'Started Coding',
    item: EXPERIENCE_DATA[2],
  },
  {
    id: 'uiux-2025',
    step: '04',
    track: 'experience',
    shortLabel: 'Perancang UI/UX',
    shortLabelEn: 'UI/UX Designer',
    item: EXPERIENCE_DATA[1],
  },
  {
    id: 'smk-2026',
    step: '05',
    track: 'education',
    shortLabel: 'SMK Telkom — PPLG',
    shortLabelEn: 'Telkom Voc. High — PPLG',
    item: EDUCATION_DATA[0],
  },
  {
    id: 'dev-2026',
    step: '06',
    track: 'experience',
    shortLabel: 'Fullstack Web Dev',
    shortLabelEn: 'Fullstack Web Dev',
    item: EXPERIENCE_DATA[0],
  },
];

const MAX_INDEX = JOURNEY_FLOW.length - 1;
const HOLD_PAD = 0.06;
const ACTIVE_SPAN = 1 - HOLD_PAD * 2;

export default function ExperienceSection() {
  const { lang, t } = useLang();
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const trunkFillRef = useRef<HTMLDivElement>(null);
  const trunkHeadRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const metaRefs = useRef<Array<HTMLDivElement | null>>([]);
  const activeIdxRef = useRef(0);

  const [activeIdx, setActiveIdx] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const scrollToStep = useCallback((targetIdx: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const pinDistance = Math.max(1, section.offsetHeight - window.innerHeight);
    const clampedIdx = Math.max(0, Math.min(MAX_INDEX, targetIdx));
    const targetRaw = HOLD_PAD + (clampedIdx / MAX_INDEX) * ACTIVE_SPAN;
    const targetY = Math.round(sectionTop + pinDistance * targetRaw);
    if (document.documentElement.classList.contains('lenis-active')) {
      window.dispatchEvent(new CustomEvent('smooth-scroll-to', { detail: { top: targetY } }));
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) {
      setReducedMotion(true);
      setActiveIdx(MAX_INDEX);
      return;
    }

    const section = sectionRef.current;
    if (!section) return;

    let rafId = 0;
    let isNear = false;
    let initialized = false;
    let targetP = 0;
    let smoothP = 0;

    const readTargetProgress = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 840;
      const pinDistance = Math.max(1, rect.height - vh);
      const raw = Math.max(0, Math.min(1, -rect.top / pinDistance));
      const normalized = Math.max(0, Math.min(1, (raw - HOLD_PAD) / ACTIVE_SPAN));
      return normalized * MAX_INDEX;
    };

    const applyVisuals = (p: number) => {
      const ratio = p / MAX_INDEX;
      const isDesktop = window.innerWidth >= 1024;

      if (trunkFillRef.current) {
        trunkFillRef.current.style.transform = `scaleY(${ratio.toFixed(4)})`;
      }

      if (trunkHeadRef.current && railRef.current) {
        const railH = Math.max(1, railRef.current.offsetHeight);
        const yPx = Math.max(0, Math.min(railH, ratio * railH));
        trunkHeadRef.current.style.transform = `translate3d(-50%, ${(yPx - 8).toFixed(1)}px, 0)`;
        trunkHeadRef.current.style.opacity = ratio > 0.01 && ratio < 0.99 ? '1' : '0';
      }

      for (let idx = 0; idx < JOURNEY_FLOW.length; idx++) {
        const isRight = idx % 2 === 0;
        const sideSign = isRight ? 1 : -1;
        const delta = idx - p;
        const absD = Math.abs(delta);
        // Clean exit-before-enter envelope: hits 0 before midpoint (0.5) so adjacent cards never overlap
        const opacity = Math.max(0, 1 - absD * 2.15);
        const yPx = Math.max(-52, Math.min(52, delta * 74));
        const xPx = isDesktop ? sideSign * Math.min(24, absD * 34) : sideSign * Math.min(14, absD * 20);
        const scale = 1 - Math.min(0.05, absD * 0.06);

        const cardEl = cardRefs.current[idx];
        if (cardEl) {
          cardEl.style.transform = `translate3d(${xPx.toFixed(1)}px, ${yPx.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
          cardEl.style.opacity = opacity.toFixed(3);
          cardEl.style.visibility = opacity > 0.01 ? 'visible' : 'hidden';
          cardEl.style.pointerEvents = absD < 0.42 ? 'auto' : 'none';
        }

        const metaEl = metaRefs.current[idx];
        if (metaEl) {
          const metaX = -sideSign * Math.min(18, absD * 26);
          const metaY = Math.max(-28, Math.min(28, delta * 40));
          metaEl.style.transform = `translate3d(${metaX.toFixed(1)}px, ${metaY.toFixed(1)}px, 0)`;
          metaEl.style.opacity = opacity.toFixed(3);
          metaEl.style.visibility = opacity > 0.01 ? 'visible' : 'hidden';
        }
      }

      const nextIdx = Math.max(0, Math.min(MAX_INDEX, Math.round(p)));
      if (nextIdx !== activeIdxRef.current) {
        activeIdxRef.current = nextIdx;
        setActiveIdx(nextIdx);
      }
    };

    const tick = () => {
      rafId = 0;
      targetP = readTargetProgress();

      if (!initialized) {
        smoothP = targetP;
        initialized = true;
      } else {
        const diff = targetP - smoothP;
        if (Math.abs(diff) < 0.0015) {
          smoothP = targetP;
        } else {
          // Crisp single-layer scrub damping (stays silky without fighting Lenis)
          smoothP += diff * 0.26;
        }
      }

      applyVisuals(smoothP);

      if (Math.abs(targetP - smoothP) >= 0.0015) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const kick = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    tick();

    const onScroll = () => {
      if (isNear) kick();
    };

    const io = new IntersectionObserver(
      (entries) => {
        isNear = Boolean(entries[0]?.isIntersecting);
        if (isNear) kick();
      },
      { rootMargin: '240px 0px' }
    );
    io.observe(section);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', kick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', kick);
    };
  }, []);

  // Reduced-motion fallback: static alternating downward flow diagram
  if (reducedMotion) {
    return (
      <section
        id="experience"
        className="scroll-mt-16 border-b border-[var(--border-hairline)] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-12 max-w-2xl space-y-3">
            <p className="font-mono text-[12px] tabular-nums text-[var(--accent)]">
              {t('04 / Perjalanan', '04 / Journey')}
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)]">
              {t('Alur pendidikan dan pengalaman', 'Education and experience flow')}
            </h2>
          </div>

          <ol className="relative space-y-4 border-l-2 border-[var(--accent)] pl-6">
            {JOURNEY_FLOW.map((entry) => {
              const isEducation = entry.track === 'education';
              return (
                <li key={entry.id} className="surface-card p-5">
                  <div className="mb-1 flex items-center justify-between gap-3 text-[12px]">
                    <span className="font-medium text-[var(--accent)]">
                      {entry.step} · {isEducation ? t('Pendidikan', 'Education') : t('Pengalaman', 'Experience')}
                    </span>
                    <span className="font-mono text-[var(--text-muted)]">
                      {lang === 'en' ? entry.item.yearEn : entry.item.year}
                    </span>
                  </div>
                  <h3 className="text-[16px] font-medium text-[var(--text-primary)]">
                    {lang === 'en' ? entry.item.titleEn : entry.item.title}
                  </h3>
                  <p className="mt-0.5 text-[12px] text-[var(--text-muted)]">
                    {lang === 'en' ? entry.item.orgEn : entry.item.org}
                  </p>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                    {lang === 'en' ? entry.item.descEn : entry.item.desc}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    );
  }

  const activeNode = JOURNEY_FLOW[activeIdx] ?? JOURNEY_FLOW[0];

  const renderCard = (entry: JourneyNode, idx: number) => {
    const isRight = idx % 2 === 0;
    const isEducation = entry.track === 'education';
    const Icon = isEducation ? GraduationCap : Briefcase;
    const nextNode = JOURNEY_FLOW[idx + 1];
    const yearLabel = lang === 'en' ? entry.item.yearEn : entry.item.year;
    const trackLabel = isEducation
      ? t('Pendidikan', 'Education')
      : t('Pengalaman', 'Experience');
    const isInitialVisible = idx === 0;

    return (
      <article
        key={entry.id}
        ref={(el) => {
          cardRefs.current[idx] = el;
        }}
        aria-hidden={idx !== activeIdx}
        style={{
          opacity: isInitialVisible ? 1 : 0,
          visibility: isInitialVisible ? 'visible' : 'hidden',
          transform: isInitialVisible
            ? 'translate3d(0px, 0px, 0) scale(1)'
            : `translate3d(${isRight ? 24 : -24}px, 52px, 0) scale(0.95)`,
          pointerEvents: isInitialVisible ? 'auto' : 'none',
        }}
        className="surface-card absolute inset-0 flex flex-col justify-between overflow-hidden border-[var(--border-strong)] p-4 sm:p-7 shadow-[var(--shadow-float)] will-change-transform"
      >
        {/* Directional Top Ember Hairline (flows outward from center spine into card) */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] ${
            isRight
              ? 'bg-gradient-to-r from-[var(--accent)] via-[#fb923c] to-transparent'
              : 'bg-gradient-to-r from-[var(--accent)] via-[#fb923c] to-transparent lg:bg-gradient-to-l'
          }`}
        />

        {/* Subtle Architectural Step Watermark */}
        <span
          aria-hidden="true"
          className={`pointer-events-none select-none absolute -top-2 font-display-name text-[72px] sm:text-[104px] font-semibold leading-none tracking-[-0.05em] text-[var(--text-primary)]/[0.045] ${
            isRight ? 'right-3 sm:right-4' : 'right-3 sm:right-4 lg:right-auto lg:left-4'
          }`}
        >
          {entry.step}
        </span>

        <div className="relative z-10 space-y-2.5 sm:space-y-4">
          {/* Track Pill + Year */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-subtle)] px-2.5 py-0.5 sm:px-3 sm:py-1 text-[11px] sm:text-[12px] font-medium text-[var(--accent)]">
              <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{trackLabel}</span>
            </span>

            <span className="font-mono text-[12px] sm:text-[13px] font-medium tabular-nums text-[var(--text-secondary)]">
              {yearLabel}
            </span>
          </div>

          {/* Title + Organization */}
          <div className="space-y-1 sm:space-y-1.5 pt-0.5">
            <h3 className="text-[18px] sm:text-[23px] font-medium leading-[1.24] tracking-[-0.02em] text-[var(--text-primary)]">
              {lang === 'en' ? entry.item.titleEn : entry.item.title}
            </h3>
            <p className="font-mono text-[12px] sm:text-[13px] text-[var(--accent)]">
              {lang === 'en' ? entry.item.orgEn : entry.item.org}
            </p>
          </div>

          {/* Description */}
          <p className="text-[13px] sm:text-[14.5px] leading-[1.6] sm:leading-[1.68] text-[var(--text-secondary)]">
            {lang === 'en' ? entry.item.descEn : entry.item.desc}
          </p>
        </div>

        {/* Bottom Directional Flow Footer */}
        <div className="relative z-10 mt-4 sm:mt-6 flex min-w-0 items-center justify-between gap-2 sm:gap-3 border-t border-[var(--border-hairline)] pt-3 sm:pt-4 text-[12px]">
          {nextNode ? (
            <button
              type="button"
              tabIndex={idx === activeIdx ? 0 : -1}
              onClick={() => scrollToStep(idx + 1)}
              className="group inline-flex min-w-0 flex-1 cursor-pointer items-center gap-1.5 sm:gap-2 text-left text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[4px]"
            >
              <ArrowDown
                className="h-3.5 w-3.5 shrink-0 text-[var(--accent)] transition-transform duration-200 group-hover:translate-y-0.5"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span className="min-w-0 truncate">
                <span className="hidden sm:inline text-[var(--text-muted)]">
                  {t('Berikutnya:', 'Next:')}{' '}
                </span>
                <span className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                  {nextNode.step} · {lang === 'en' ? nextNode.shortLabelEn : nextNode.shortLabel}
                </span>
              </span>
            </button>
          ) : (
            <span className="inline-flex min-w-0 flex-1 items-center gap-1.5 truncate font-medium text-[var(--accent)]">
              <span className="shrink-0">2026+</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{t('Terus bertumbuh', 'Still building')}</span>
            </span>
          )}

          <span className="shrink-0 font-mono text-[11px] sm:text-[12px] tabular-nums text-[var(--text-muted)]">
            {entry.step} / {String(JOURNEY_FLOW.length).padStart(2, '0')}
          </span>
        </div>
      </article>
    );
  };

  const renderOppositeMeta = (entry: JourneyNode, idx: number, align: 'left' | 'right') => {
    const isEducation = entry.track === 'education';
    const yearLabel = lang === 'en' ? entry.item.yearEn : entry.item.year;
    const trackLabel = isEducation
      ? t('Pendidikan', 'Education')
      : t('Pengalaman', 'Experience');
    const isInitialVisible = idx === 0;

    return (
      <div
        key={`meta-${entry.id}`}
        ref={(el) => {
          metaRefs.current[idx] = el;
        }}
        aria-hidden="true"
        style={{
          opacity: isInitialVisible ? 1 : 0,
          visibility: isInitialVisible ? 'visible' : 'hidden',
          transform: isInitialVisible ? 'translate3d(0px, 0px, 0)' : 'translate3d(0px, 28px, 0)',
        }}
        className={`pointer-events-none hidden lg:flex absolute inset-0 flex-col justify-center will-change-transform ${
          align === 'right' ? 'items-end pr-6 text-right' : 'items-start pl-6 text-left'
        }`}
      >
        <span className="font-mono text-[12px] font-medium tabular-nums text-[var(--accent)]">
          {t('Tahap', 'Step')} {entry.step} · {trackLabel}
        </span>
        <span className="font-display-name mt-1.5 text-[44px] xl:text-[52px] font-semibold leading-[1.02] tracking-[-0.04em] text-[var(--text-primary)]">
          {yearLabel}
        </span>
        <span className="mt-2 text-[14px] text-[var(--text-muted)]">
          {lang === 'en' ? entry.shortLabelEn : entry.shortLabel}
        </span>
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative scroll-mt-0 min-h-[300svh] sm:min-h-[330svh] lg:min-h-[360svh] border-b border-[var(--border-hairline)]"
    >
      {/* Pinned Full-Viewport Stage — alternates smoothly Right (01) -> Left (02) -> Right (03) -> Left (04) -> Right (05) -> Left (06) */}
      <div className="sticky top-0 flex min-h-[100svh] flex-col justify-center overflow-x-clip pt-24 pb-20 sm:pt-28 sm:pb-24">
        <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
          {/* Compact Top Header + Live Stage Counter */}
          <div className="mb-7 sm:mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-xl space-y-2">
              <p className="font-mono text-[12px] tabular-nums text-[var(--accent)]">
                {t('04 / Perjalanan', '04 / Journey')}
              </p>
              <h2 className="text-[26px] sm:text-[34px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)]">
                {t('Alur pendidikan dan pengalaman', 'Education and experience flow')}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-subtle)] px-3 py-1 font-mono text-[12px] font-medium tabular-nums text-[var(--accent)]">
                <span>
                  {t('Tahap', 'Step')} {activeNode.step} / {String(JOURNEY_FLOW.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="opacity-50">·</span>
                <span>{lang === 'en' ? activeNode.item.yearEn : activeNode.item.year}</span>
              </span>

              <span
                className={`hidden sm:inline-flex items-center gap-1.5 text-[12px] text-[var(--text-muted)] transition-opacity duration-300 ${
                  activeIdx < MAX_INDEX ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <span>{t('Gulir pelan ke bawah', 'Scroll gently down')}</span>
                <ArrowDown className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={2} aria-hidden="true" />
              </span>
            </div>
          </div>

          {/* 3-Column Alternating Stage on Desktop (Left Lane | Center Vertical Spine | Right Lane), Clean Left-Rail Stage on Mobile */}
          <div className="grid grid-cols-[44px_minmax(0,1fr)] items-center gap-4 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_104px_minmax(0,1fr)] lg:gap-0">
            {/* LEFT LANE (Desktop: Cards 02, 04, 06 + Opposite Year for 01, 03, 05 | Mobile: shares col 2) */}
            <div className="pointer-events-none relative col-start-2 row-start-1 min-h-[400px] min-w-0 sm:min-h-[370px] lg:col-start-1 lg:row-start-1 lg:min-h-[380px]">
              {JOURNEY_FLOW.map((entry, idx) =>
                idx % 2 === 1
                  ? renderCard(entry, idx)
                  : renderOppositeMeta(entry, idx, 'right')
              )}
            </div>

            {/* CENTER VERTICAL FLOW SPINE (Left rail on Mobile, Center trunk on Desktop) */}
            <div className="relative col-start-1 row-start-1 flex flex-col items-center justify-center lg:col-start-2 lg:row-start-1">
              {/* Vertical Trunk Rail */}
              <div
                ref={railRef}
                aria-hidden="true"
                className="pointer-events-none absolute top-[18px] bottom-[18px] left-1/2 w-[2px] -translate-x-1/2 rounded-full bg-[var(--border-hairline)]"
              >
                <div
                  ref={trunkFillRef}
                  style={{ transform: 'scaleY(0)' }}
                  className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[var(--accent)] via-[#fb923c] to-[var(--accent)] shadow-[0_0_12px_rgba(249,115,22,0.45)] will-change-transform"
                />
                <div
                  ref={trunkHeadRef}
                  style={{ opacity: 0, transform: 'translate3d(-50%, 0px, 0)' }}
                  className="absolute top-0 left-1/2 z-20 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] shadow-[0_0_12px_rgba(249,115,22,0.7)] transition-opacity duration-200 will-change-transform"
                >
                  <ArrowDown className="h-2.5 w-2.5" strokeWidth={2.75} />
                </div>
              </div>

              <ol
                aria-label={t('Diagram alur perjalanan', 'Journey flow diagram')}
                className="relative z-10 flex w-full flex-col items-center space-y-6"
              >
                {JOURNEY_FLOW.map((entry, idx) => {
                  const isRight = idx % 2 === 0;
                  const isPassed = idx <= activeIdx;
                  const isCurrent = idx === activeIdx;
                  const yearLabel = lang === 'en' ? entry.item.yearEn : entry.item.year;

                  return (
                    <li
                      key={entry.id}
                      className="relative flex w-full items-center justify-center"
                    >
                      {/* Desktop Alternating Horizontal Branch Connector (Right on 01/03/05, Left on 02/04/06) */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none hidden lg:block absolute top-1/2 h-[2px] w-[34px] -translate-y-1/2 bg-[var(--border-hairline)] ${
                          isRight ? 'left-1/2 ml-[18px]' : 'right-1/2 mr-[18px]'
                        }`}
                      >
                        <span
                          className={`block h-full w-full bg-[var(--accent)] transition-transform duration-300 ease-[var(--ease-out)] ${
                            isRight ? 'origin-left' : 'origin-right'
                          } ${isCurrent ? 'scale-x-100' : 'scale-x-0'}`}
                        />
                      </span>

                      {/* Mobile Horizontal Connector (node -> card on right) */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 left-1/2 ml-[18px] h-[2px] w-5 -translate-y-1/2 bg-[var(--border-hairline)] lg:hidden"
                      >
                        <span
                          className={`block h-full w-full origin-left bg-[var(--accent)] transition-transform duration-300 ease-[var(--ease-out)] ${
                            isCurrent ? 'scale-x-100' : 'scale-x-0'
                          }`}
                        />
                      </span>

                      {/* Clickable Milestone Node */}
                      <button
                        type="button"
                        onClick={() => scrollToStep(idx)}
                        aria-current={isCurrent ? 'step' : undefined}
                        aria-label={`${entry.step} — ${lang === 'en' ? entry.item.titleEn : entry.item.title} (${yearLabel})`}
                        className={`relative z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-[10px] border font-mono text-[11px] font-semibold tabular-nums transition-[transform,background-color,border-color,color,box-shadow] duration-300 ease-[var(--ease-spring)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                          isCurrent
                            ? 'scale-110 border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)] ring-4 ring-[var(--accent-subtle)] shadow-[0_0_18px_rgba(249,115,22,0.38)]'
                            : isPassed
                            ? 'scale-100 border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]'
                            : 'scale-95 border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-border)]'
                        }`}
                      >
                        {entry.step}
                      </button>

                      {/* Downward Flow Chevron between steps */}
                      {idx < JOURNEY_FLOW.length - 1 && (
                        <ChevronDown
                          aria-hidden="true"
                          strokeWidth={2}
                          className={`pointer-events-none absolute -bottom-[18px] left-1/2 z-10 h-3 w-3 -translate-x-1/2 transition-colors duration-300 ${
                            activeIdx > idx ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]/60'
                          }`}
                        />
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* RIGHT LANE (Desktop: Cards 01, 03, 05 + Opposite Year for 02, 04, 06 | Mobile: shares col 2) */}
            <div className="pointer-events-none relative col-start-2 row-start-1 min-h-[400px] min-w-0 sm:min-h-[370px] lg:col-start-3 lg:row-start-1 lg:min-h-[380px]">
              {JOURNEY_FLOW.map((entry, idx) =>
                idx % 2 === 0
                  ? renderCard(entry, idx)
                  : renderOppositeMeta(entry, idx, 'left')
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
