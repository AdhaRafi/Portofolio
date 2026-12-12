'use client';

import * as React from 'react';
import { ArrowUpRight, FolderGit2, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface WorksWheelItem {
  id: string;
  title: string;
  shortTitle?: string;
  categoryBadge?: string;
  statusPill?: string;
  desc?: string;
  tags?: string[];
  image?: string;
  href?: string;
  actionLabel?: string;
}

export interface WorksWheelProps
  extends Omit<React.ComponentPropsWithoutRef<'div'>, 'children'> {
  items: WorksWheelItem[];
  label?: string;
  action?: string;
}

/* Geometry from @crafterui/works-wheel: front card measured against stage,
   ring and curved 3D vertical drum radii measured proportionally off card height. */
const CARD_H = 0.38;
const CARD_RATIO = 1.45;
const STEP = 40;
const DRUM = 2.22;
const LENS = 2.7;
const RING_R = 1.14;
const BOW = 1.82;
const TITLE = 0.12;
const INDEX = 0.044;
const CULL = 1.6;

const WHEEL_UNITS = 760;
const DRAG_UNITS = 360;
const SETTLE = 140;
const EASE = 0.12;

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const rad = (deg: number) => (deg * Math.PI) / 180;
const bowAt = (drumDeg: number, bow: number) =>
  -bow * (1 - Math.cos(rad(drumDeg)));

function place(
  ringDeg: number,
  drumDeg: number,
  ringR: number,
  drumR: number,
  bow: number,
  m: number
) {
  return (
    `translateX(${m * bowAt(drumDeg, bow)}px)` +
    ` rotateZ(${(1 - m) * ringDeg}deg) translateY(${-(1 - m) * ringR}px)` +
    ` rotateX(${m * drumDeg}deg) translateZ(${m * drumR}px)`
  );
}

export function WorksWheel({
  items,
  label = "Projects '26",
  action = 'Lihat Project',
  className,
  ...props
}: WorksWheelProps) {
  const stageRef = React.useRef<HTMLDivElement>(null);
  const wheelRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<(HTMLElement | null)[]>([]);
  const labelRef = React.useRef<HTMLDivElement>(null);
  const infoRef = React.useRef<HTMLDivElement>(null);

  const turn = React.useRef(0);
  const target = React.useRef(0);
  const drag = React.useRef<{ lastY: number; startY: number; moved: boolean } | null>(null);
  const settling = React.useRef(0);

  const [active, setActive] = React.useState(0);
  const [inDrum, setInDrum] = React.useState(false);
  const [stage, setStage] = React.useState({ w: 0, h: 0 });
  const [reduced, setReduced] = React.useState(false);

  const count = items.length;
  const last = Math.max(count - 1, 0);

  React.useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const read = () => setReduced(query.matches);
    read();
    query.addEventListener('change', read);
    return () => query.removeEventListener('change', read);
  }, []);

  React.useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const read = () => setStage({ w: el.clientWidth, h: el.clientHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const isCompact = stage.w > 0 && stage.w < 768;

  const metrics = React.useMemo(() => {
    const { w, h } = stage;
    const maxWFrac = w < 640 ? 0.66 : w < 900 ? 0.48 : 0.34;
    const cardW = Math.min(h * CARD_H * CARD_RATIO, w * maxWFrac);
    const cardH = cardW / CARD_RATIO;
    const drumR = cardH * (w < 640 ? 2.55 : DRUM);
    const ringR = cardH * (w < 640 ? 1.05 : RING_R);
    const ringScale = count
      ? clamp((((2 * Math.PI * ringR) / count) * 0.78) / (cardW || 1), 0.22, 0.72)
      : 1;

    return {
      cardW,
      cardH,
      ringR,
      ringScale,
      drumR,
      bow: cardH * (w < 640 ? 0.85 : BOW),
      depth: cardH * LENS,
      title: clamp(cardH * TITLE, 22, 42),
      index: clamp(cardH * INDEX, 11, 13.5),
    };
  }, [stage, count]);

  // Single rAF loop writing transforms directly to DOM (no per-frame React re-renders)
  React.useEffect(() => {
    if (!stage.h) return;
    let frame = 0;
    const { ringR, ringScale, drumR, bow } = metrics;

    const draw = () => {
      frame = requestAnimationFrame(draw);
      const gap = target.current - turn.current;
      if (Math.abs(gap) < 0.0005) turn.current = target.current;
      else turn.current += gap * (reduced ? 1 : EASE);

      const t = turn.current;
      const m = clamp(t, 0, 1);
      const pos = Math.max(0, t - 1);

      if (wheelRef.current) {
        wheelRef.current.style.transform = `translateZ(${-m * drumR}px)`;
      }

      for (let i = 0; i < count; i++) {
        const d = i - pos;
        const drumDeg = d * STEP;
        const card = cardRefs.current[i];
        if (card) {
          card.style.transform = place(
            d * (360 / count),
            drumDeg,
            ringR,
            drumR,
            bow,
            m
          );
          card.style.opacity = m > 0.5 && Math.abs(d) > CULL ? '0' : '1';
          card.style.zIndex = String(Math.round(100 - Math.abs(d) * 2));
        }
        const face = card?.firstElementChild as HTMLElement | null;
        if (face) face.style.transform = `scale(${lerp(ringScale, 1, m)})`;
      }

      if (labelRef.current) {
        labelRef.current.style.opacity = String(clamp(1 - m * 2.2, 0, 1));
      }
      if (infoRef.current) infoRef.current.style.opacity = String(m);

      const near = clamp(Math.round(pos), 0, last);
      setActive((prev) => (prev === near ? prev : near));
      const nowDrum = m > 0.55;
      setInDrum((prev) => (prev === nowDrum ? prev : nowDrum));
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [metrics, stage.h, count, last, reduced]);

  const to = React.useCallback(
    (next: number) => {
      target.current = clamp(next, 0, last + 1);
    },
    [last]
  );

  // Wheel scrolls the 3D drum while inside [0, last + 1], releasing cleanly at both ends
  React.useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      const next = target.current + event.deltaY / WHEEL_UNITS;
      if (next > 0 && next < last + 1) {
        event.preventDefault();
      }
      to(next);
      window.clearTimeout(settling.current);
      settling.current = window.setTimeout(
        () => to(Math.round(target.current)),
        SETTLE
      );
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
      window.clearTimeout(settling.current);
    };
  }, [to, last]);

  const activeItem = items[active];

  return (
    <div
      className={cn(
        'relative h-[82vh] min-h-[580px] max-h-[820px] w-full overflow-hidden select-none text-neutral-950 dark:text-white',
        className
      )}
      {...props}
    >
      {/* Interactive 3D Stage */}
      <div
        ref={stageRef}
        tabIndex={0}
        role="listbox"
        aria-label={label}
        aria-activedescendant={`works-wheel-${active}`}
        className="absolute inset-0 cursor-grab touch-pan-x outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-neutral-900 dark:focus-visible:outline-white active:cursor-grabbing"
        style={{ perspective: `${metrics.depth}px` }}
        onPointerDown={(event) => {
          if ((event.target as HTMLElement).closest('button, a')) return;
          drag.current = { lastY: event.clientY, startY: event.clientY, moved: false };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!drag.current) return;
          if (Math.abs(event.clientY - drag.current.startY) > 6) {
            drag.current.moved = true;
          }
          to(target.current + (drag.current.lastY - event.clientY) / DRAG_UNITS);
          drag.current.lastY = event.clientY;
        }}
        onPointerUp={() => {
          if (!drag.current) return;
          drag.current = null;
          if (target.current > 0.35) to(Math.round(target.current));
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown') to(Math.round(target.current) + 1);
          else if (event.key === 'ArrowUp') to(Math.round(target.current) - 1);
          else return;
          event.preventDefault();
        }}
      >
        <div
          ref={wheelRef}
          className={`absolute left-1/2 [transform-style:preserve-3d] ${
            isCompact ? 'top-[40%]' : 'top-1/2'
          }`}
        >
          {items.map((item, i) => {
            const isFront = inDrum && i === active;
            const handleCardClick = (e: React.MouseEvent) => {
              if (drag.current?.moved) {
                e.preventDefault();
                return;
              }
              if (!isFront) {
                e.preventDefault();
                to(i + 1);
              }
            };

            return (
              <a
                key={item.id}
                id={`works-wheel-${i}`}
                role="option"
                aria-selected={i === active}
                href={item.href || '#portfolio'}
                target={item.href ? '_blank' : undefined}
                rel={item.href ? 'noopener noreferrer' : undefined}
                onClick={handleCardClick}
                ref={(node) => {
                  cardRefs.current[i] = node;
                }}
                className="group absolute [backface-visibility:hidden] cursor-pointer"
                style={{
                  width: metrics.cardW,
                  height: metrics.cardH,
                  marginLeft: -metrics.cardW / 2,
                  marginTop: -metrics.cardH / 2,
                }}
              >
                <span className="relative block size-full overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-black/10 dark:border-white/15 shadow-[0_20px_48px_-16px_rgba(0,0,0,0.28)] dark:shadow-[0_24px_56px_-16px_rgba(0,0,0,0.85)]">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      draggable={false}
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="size-full flex flex-col items-center justify-center p-5 text-center bg-gradient-to-br from-neutral-800 via-neutral-900 to-black text-neutral-300">
                      <FolderGit2 className="w-9 h-9 mb-2.5 text-white/75" />
                      <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                        {item.categoryBadge || 'WEB APPLICATION'}
                      </span>
                      <span className="mt-1.5 font-serif text-base font-bold text-white line-clamp-2">
                        {item.shortTitle || item.title}
                      </span>
                    </div>
                  )}

                  {/* Index number chip */}
                  <span className="pointer-events-none absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-[10px] font-mono bg-black/65 text-white backdrop-blur-md border border-white/15">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {/* Hover action pill on active front card */}
                  {isFront && item.href && (
                    <span className="pointer-events-none absolute right-3 bottom-3 flex translate-y-1 items-center gap-1 rounded-full px-3 py-1 text-[11px] font-mono bg-white/90 dark:bg-black/80 text-neutral-950 dark:text-white border border-black/10 dark:border-white/15 backdrop-blur-md opacity-0 transition duration-200 group-hover:translate-y-0 group-hover:opacity-100">
                      <span>{item.actionLabel || action}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  )}
                </span>
              </a>
            );
          })}
        </div>
      </div>

      {/* Center Ring Title (visible at turn = 0) */}
      <div
        ref={labelRef}
        className={`pointer-events-none absolute inset-x-0 flex flex-col items-center justify-center text-center px-4 ${
          isCompact ? 'top-[40%] -translate-y-1/2' : 'inset-y-0'
        }`}
      >
        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-neutral-500 dark:text-neutral-400 mb-1.5">
          Selected Works
        </span>
        <h2
          className="font-editorial italic font-bold tracking-tight text-neutral-950 dark:text-white leading-none"
          style={{ fontSize: metrics.title }}
        >
          {label}
        </h2>
        <span className="mt-2.5 font-mono text-[10px] text-neutral-500 dark:text-neutral-400">
          Scroll, drag, atau klik project →
        </span>
      </div>

      {/* Active Project Details Panel (fades in smoothly as ring opens into 3D drum) */}
      <div
        ref={infoRef}
        className={cn(
          'opacity-0 transition-none',
          inDrum ? 'pointer-events-auto' : 'pointer-events-none',
          isCompact
            ? 'absolute inset-x-4 bottom-4 rounded-2xl p-4 bg-white/85 dark:bg-[#111117]/88 backdrop-blur-xl border border-black/10 dark:border-white/15 shadow-xl'
            : 'absolute top-1/2 left-[4%] xl:left-[6%] -translate-y-1/2 w-[26%] max-w-[320px] space-y-3'
        )}
      >
        {activeItem && (
          <>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 rounded-sm bg-black/[0.06] dark:bg-white/[0.08] border border-black/15 dark:border-white/15 text-neutral-700 dark:text-neutral-300">
                {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </span>
              {activeItem.statusPill && (
                <span className="font-mono text-[10px] text-neutral-500 dark:text-neutral-400">
                  {activeItem.statusPill}
                </span>
              )}
            </div>

            <h3 className="font-serif text-lg sm:text-2xl font-bold leading-snug tracking-tight text-neutral-950 dark:text-white">
              {activeItem.title}
            </h3>

            {activeItem.desc && (
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed line-clamp-3">
                {activeItem.desc}
              </p>
            )}

            {activeItem.tags && activeItem.tags.length > 0 && (
              <div className="hidden sm:flex flex-wrap gap-1.5 pt-0.5">
                {activeItem.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-black/[0.05] dark:bg-white/[0.06] text-neutral-600 dark:text-neutral-300 border border-black/10 dark:border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="flex items-center gap-2 pt-1">
              {activeItem.href && (
                <a
                  href={activeItem.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 transition-colors"
                >
                  <span>{activeItem.actionLabel || action}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={() => to(0)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-mono text-neutral-600 dark:text-neutral-300 border border-black/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Ring</span>
              </button>
            </div>
          </>
        )}
      </div>

      {/* Right-Hand Interactive Project Index */}
      <ol
        aria-label="Daftar Project"
        className={cn(
          'absolute z-20',
          isCompact
            ? 'top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 max-w-[92%] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-1 px-2 rounded-full bg-white/75 dark:bg-black/55 backdrop-blur-md border border-black/10 dark:border-white/15'
            : 'top-1/2 right-[4%] xl:right-[6%] -translate-y-1/2 text-right space-y-2'
        )}
        style={{ fontSize: metrics.index }}
      >
        {items.map((item, i) => {
          const isSelected = inDrum && i === active;
          return (
            <li key={item.id} className="shrink-0">
              <button
                type="button"
                onClick={() => to(i + 1)}
                className={cn(
                  'cursor-pointer transition-all outline-none focus-visible:ring-1 focus-visible:ring-neutral-900 dark:focus-visible:ring-white',
                  isCompact
                    ? cn(
                        'px-2.5 py-1 rounded-full text-[11px] font-mono whitespace-nowrap',
                        isSelected
                          ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-medium'
                          : 'text-neutral-600 dark:text-neutral-300'
                      )
                    : cn(
                        'inline-flex items-center gap-2 font-mono tracking-tight hover:text-neutral-950 dark:hover:text-white',
                        isSelected
                          ? 'text-neutral-950 dark:text-white font-semibold translate-x-[-4px]'
                          : 'text-neutral-400 dark:text-neutral-500'
                      )
                )}
              >
                {!isCompact && (
                  <span className="text-[10px] opacity-60">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                )}
                <span>{item.shortTitle || item.title}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default WorksWheel;
