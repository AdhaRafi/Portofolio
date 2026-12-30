'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';

export interface DockApp {
  id: string;
  name: string;
  icon: string;
  badge?: string;
}

export interface MacOSDockProps {
  apps: DockApp[];
  onAppClick: (appId: string) => void;
  openApps?: string[];
  dividerAfterIndex?: number;
  tabIndex?: number;
  className?: string;
}

interface DockConfig {
  baseIconSize: number;
  maxScale: number;
  effectWidth: number;
  baseSpacing: number;
  padding: number;
}

const DEFAULT_CONFIG: DockConfig = {
  baseIconSize: 48,
  maxScale: 1.62,
  effectWidth: 250,
  baseSpacing: 7,
  padding: 9,
};

function computeResponsiveConfig(appCount: number, hasDivider: boolean): DockConfig {
  if (typeof window === 'undefined') return DEFAULT_CONFIG;

  const vw = window.innerWidth;
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  const dividerGap = hasDivider ? 14 : 0;

  let idealSize = 48;
  let maxScale = isTouch ? 1.0 : 1.62;
  let effectWidth = 250;
  let baseSpacing = 7;
  let padding = 9;

  if (vw < 480) {
    idealSize = 36;
    maxScale = 1.0;
    effectWidth = 140;
    baseSpacing = 4;
    padding = 7;
  } else if (vw < 768) {
    idealSize = 42;
    maxScale = isTouch ? 1.0 : 1.4;
    effectWidth = 200;
    baseSpacing = 6;
    padding = 8;
  } else if (vw < 1024) {
    idealSize = 46;
    maxScale = isTouch ? 1.0 : 1.5;
    effectWidth = 225;
    baseSpacing = 6;
    padding = 8;
  }

  const maxDockW = Math.max(260, vw - 20);
  const count = Math.max(1, appCount);
  const maxFitSize = Math.floor(
    (maxDockW - padding * 2 - dividerGap - (count - 1) * baseSpacing) / count
  );
  const baseIconSize = Math.max(28, Math.min(idealSize, maxFitSize));

  return { baseIconSize, maxScale, effectWidth, baseSpacing, padding };
}

const MacOSDock: React.FC<MacOSDockProps> = ({
  apps,
  onAppClick,
  openApps = [],
  dividerAfterIndex,
  tabIndex = 0,
  className = '',
}) => {
  const hasDivider =
    dividerAfterIndex !== undefined &&
    dividerAfterIndex >= 0 &&
    dividerAfterIndex < apps.length - 1;
  const dividerGap = hasDivider ? 14 : 0;

  const [config, setConfig] = useState<DockConfig>(DEFAULT_CONFIG);
  const { baseIconSize, maxScale, effectWidth, baseSpacing, padding } = config;

  const dockRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const iconRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const scalesRef = useRef<number[]>(apps.map(() => 1));
  const mouseXRef = useRef<number | null>(null);
  const rafRef = useRef<number>(0);

  // Sync responsive config on mount and resize (SSR-safe, no hydration mismatch)
  useEffect(() => {
    const sync = () => setConfig(computeResponsiveConfig(apps.length, hasDivider));
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, [apps.length, hasDivider]);

  // Authentic macOS cosine-based magnification curve
  const getTargetScales = useCallback(
    (mouseX: number | null) => {
      if (mouseX === null || maxScale <= 1) {
        return apps.map(() => 1);
      }
      return apps.map((_, index) => {
        const extraOffset = hasDivider && index > dividerAfterIndex! ? dividerGap : 0;
        const normalCenter =
          index * (baseIconSize + baseSpacing) + extraOffset + baseIconSize / 2;
        const minX = mouseX - effectWidth / 2;
        const maxX = mouseX + effectWidth / 2;

        if (normalCenter < minX || normalCenter > maxX) return 1;

        const theta = ((normalCenter - minX) / effectWidth) * 2 * Math.PI;
        const clamped = Math.min(Math.max(theta, 0), 2 * Math.PI);
        const factor = (1 - Math.cos(clamped)) / 2;
        return 1 + factor * (maxScale - 1);
      });
    },
    [apps, baseIconSize, baseSpacing, dividerAfterIndex, dividerGap, effectWidth, hasDivider, maxScale]
  );

  const applyLayout = useCallback(
    (scales: number[]) => {
      let cursorX = 0;
      let dividerCenter = 0;

      for (let i = 0; i < apps.length; i++) {
        const scale = scales[i] ?? 1;
        const size = baseIconSize * scale;
        const el = iconRefs.current[i];

        if (el) {
          el.style.left = `${cursorX.toFixed(1)}px`;
          el.style.width = `${size.toFixed(1)}px`;
          el.style.height = `${size.toFixed(1)}px`;
          el.style.zIndex = String(Math.round(scale * 10));
        }

        cursorX += size;
        if (hasDivider && i === dividerAfterIndex) {
          dividerCenter = cursorX + (baseSpacing + dividerGap) / 2;
          cursorX += baseSpacing + dividerGap;
        } else if (i < apps.length - 1) {
          cursorX += baseSpacing;
        }
      }

      if (dividerRef.current && hasDivider) {
        dividerRef.current.style.left = `${dividerCenter.toFixed(1)}px`;
      }

      if (dockRef.current) {
        dockRef.current.style.width = `${(cursorX + padding * 2).toFixed(1)}px`;
      }
    },
    [apps.length, baseIconSize, baseSpacing, dividerAfterIndex, dividerGap, hasDivider, padding]
  );

  // Reset resting positions whenever config or app list changes
  useEffect(() => {
    scalesRef.current = apps.map(() => 1);
    applyLayout(scalesRef.current);
  }, [apps.length, config, applyLayout]);

  // GPU-only RAF animation loop (0 React re-renders during magnification, 0% CPU at rest)
  const startAnimation = useCallback(() => {
    if (rafRef.current) return;

    const tick = () => {
      rafRef.current = 0;
      const targets = getTargetScales(mouseXRef.current);
      const lerp = mouseXRef.current !== null ? 0.24 : 0.16;
      let needsMore = false;

      const nextScales = scalesRef.current;
      for (let i = 0; i < apps.length; i++) {
        const cur = nextScales[i] ?? 1;
        const tgt = targets[i] ?? 1;
        const diff = tgt - cur;
        if (Math.abs(diff) > 0.002) {
          nextScales[i] = cur + diff * lerp;
          needsMore = true;
        } else {
          nextScales[i] = tgt;
        }
      }

      applyLayout(nextScales);

      if (needsMore) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [apps.length, applyLayout, getTargetScales]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== 'mouse' || maxScale <= 1) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const dockEl = dockRef.current;
      if (!dockEl) return;

      const rect = dockEl.getBoundingClientRect();
      mouseXRef.current = e.clientX - rect.left - padding;
      startAnimation();
    },
    [maxScale, padding, startAnimation]
  );

  const handlePointerLeave = useCallback(() => {
    if (mouseXRef.current === null) return;
    mouseXRef.current = null;
    startAnimation();
  }, [startAnimation]);

  const handleItemClick = (appId: string, index: number) => {
    const el = iconRefs.current[index];
    if (el && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const bouncePx = Math.max(7, Math.round(baseIconSize * 0.18));
      el.animate(
        [
          { transform: 'translate3d(0, 0, 0)' },
          { transform: `translate3d(0, -${bouncePx}px, 0)` },
          { transform: 'translate3d(0, 0, 0)' },
        ],
        { duration: 300, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );
    }
    onAppClick(appId);
  };

  // Resting layout values for initial SSR & static width
  const restingContentWidth =
    apps.length * baseIconSize + Math.max(0, apps.length - 1) * baseSpacing + dividerGap;

  let initialCursor = 0;
  const initialLefts = apps.map((_, i) => {
    const left = initialCursor;
    initialCursor += baseIconSize;
    if (hasDivider && i === dividerAfterIndex) {
      initialCursor += baseSpacing + dividerGap;
    } else if (i < apps.length - 1) {
      initialCursor += baseSpacing;
    }
    return left;
  });

  const initialDividerLeft = hasDivider
    ? initialLefts[dividerAfterIndex!] + baseIconSize + (baseSpacing + dividerGap) / 2
    : 0;

  return (
    <div
      ref={dockRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`macos-dock-tray select-none ${className}`}
      style={{
        width: `${restingContentWidth + padding * 2}px`,
        borderRadius: `${Math.max(16, Math.round(baseIconSize * 0.42))}px`,
        padding: `${padding}px ${padding}px ${padding + 3}px`,
      }}
    >
      <div
        className="relative"
        style={{
          height: `${baseIconSize}px`,
          width: '100%',
        }}
      >
        {hasDivider && (
          <div
            ref={dividerRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 h-[68%] w-px -translate-x-1/2 -translate-y-1/2 bg-[var(--border-strong)]"
            style={{ left: `${initialDividerLeft}px` }}
          />
        )}

        {apps.map((app, index) => {
          const isOpen = openApps.includes(app.id);
          return (
            <button
              key={app.id}
              ref={(el) => {
                iconRefs.current[index] = el;
              }}
              type="button"
              tabIndex={tabIndex}
              aria-label={app.name}
              aria-current={isOpen ? 'page' : undefined}
              onClick={() => handleItemClick(app.id, index)}
              className="group absolute bottom-0 flex cursor-pointer flex-col items-center justify-end rounded-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              style={{
                left: `${initialLefts[index]}px`,
                width: `${baseIconSize}px`,
                height: `${baseIconSize}px`,
                transformOrigin: 'bottom center',
              }}
            >
              {/* macOS Floating Tooltip Pill above hovered icon */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)]/95 px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] opacity-0 shadow-md transition-[opacity,transform] duration-150 ease-[var(--ease-out)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
              >
                {app.name}
              </span>

              <img
                src={app.icon}
                alt=""
                aria-hidden="true"
                width={baseIconSize}
                height={baseIconSize}
                draggable={false}
                className="h-full w-full object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.28)]"
              />

              {/* Optional compact corner badge (e.g. ID / EN on Translate icon) */}
              {app.badge && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-1 -right-1 rounded-[5px] border border-white/30 bg-[#09090b]/88 px-1 py-[1px] font-mono text-[8px] font-semibold leading-none tracking-[0.04em] text-white shadow-xs"
                >
                  {app.badge}
                </span>
              )}

              {/* Active Section Indicator (clean ember hairline dash — no dots) */}
              {isOpen && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[6px] left-1/2 h-[2.5px] w-3.5 -translate-x-1/2 rounded-full bg-[var(--accent)] shadow-[0_0_8px_rgba(249,115,22,0.75)]"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MacOSDock;
