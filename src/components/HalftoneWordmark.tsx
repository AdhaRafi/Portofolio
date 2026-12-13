'use client';

import { useEffect, useRef } from 'react';

interface HalftoneDot {
  x: number;
  y: number;
  baseR: number;
  r: number;
  vr: number;
}

interface HalftoneWordmarkProps {
  text?: string;
}

export default function HalftoneWordmark({ text = 'rafikuy' }: HalftoneWordmarkProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let cancelled = false;
    let rafId = 0;
    let resizeRaf = 0;
    let isVisible = true;
    let cssW = 1440;
    let cssH = 290;
    let dots: HalftoneDot[] = [];

    const readThemeIsDark = () => {
      const root = document.documentElement;
      return root.classList.contains('dark') || root.getAttribute('data-theme') === 'dark';
    };
    let isDarkTheme = readThemeIsDark();

    const pointer = { active: false, x: -9999, y: -9999 };

    const buildDots = () => {
      const rect = container.getBoundingClientRect();
      cssW = Math.max(320, Math.round(rect.width || window.innerWidth));
      // Tall edge-to-edge editorial wordmark band with room for the "y" descender
      cssH = Math.round(Math.max(135, Math.min(370, cssW * 0.255)));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Rasterize the giant lowercase wordmark onto an offscreen canvas at 1:1 CSS pixels
      const off = document.createElement('canvas');
      off.width = cssW;
      off.height = cssH;
      const offCtx = off.getContext('2d', { willReadFrequently: true });
      if (!offCtx) return;

      const fontFamily =
        getComputedStyle(document.documentElement)
          .getPropertyValue('--font-display-face')
          .trim() || '"Inter Tight", "Plus Jakarta Sans", system-ui, sans-serif';

      // Fit wordmark cleanly across ~97% of full viewport width
      const probeSize = 200;
      offCtx.font = `700 ${probeSize}px ${fontFamily}`;
      const measuredW = Math.max(1, offCtx.measureText(text).width);
      const fittedSize = (cssW * 0.96 / measuredW) * probeSize;

      offCtx.clearRect(0, 0, cssW, cssH);
      offCtx.fillStyle = '#000000';
      offCtx.font = `700 ${fittedSize.toFixed(1)}px ${fontFamily}`;
      offCtx.textAlign = 'center';
      offCtx.textBaseline = 'alphabetic';
      // Keep full descender of "y" visible above the bottom edge
      offCtx.fillText(text, cssW / 2, cssH * 0.82);

      const { data } = offCtx.getImageData(0, 0, cssW, cssH);
      const step = Math.max(4.6, Math.min(7.8, cssW / 185));
      const maxDotR = step * 0.44;
      const nextDots: HalftoneDot[] = [];

      for (let y = step * 0.5; y < cssH; y += step) {
        const py = Math.min(cssH - 1, Math.round(y));
        // Subtle vertical gradient falloff near the top ascenders gives a crisp halftone screen feel
        for (let x = step * 0.5; x < cssW; x += step) {
          const px = Math.min(cssW - 1, Math.round(x));
          const alpha = data[(py * cssW + px) * 4 + 3] / 255;
          if (alpha < 0.14) continue;

          // Edge pixels taper into smaller dots while glyph interiors form bold uniform halftone circles
          const baseR = maxDotR * (0.36 + alpha * 0.64);
          nextDots.push({ x, y, baseR, r: baseR, vr: 0 });
        }
      }

      dots = nextDots;
    };

    const renderFrame = () => {
      if (cancelled) return;
      if (!isVisible) {
        rafId = 0;
        return;
      }

      ctx.clearRect(0, 0, cssW, cssH);

      const radius = Math.min(150, cssW * 0.14);
      const radiusSq = radius * radius;
      let animating = false;

      // Crisp signature ember dot-matrix in BOTH Dark and Light modes
      const baseColor = isDarkTheme ? [249, 115, 22] : [200, 62, 9];
      const glowColor = isDarkTheme ? [254, 215, 170] : [249, 115, 22];

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let boost = 0;

        if (!reducedMotion && pointer.active) {
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < radiusSq) {
            const dist = Math.sqrt(distSq);
            boost = Math.pow(1 - dist / radius, 1.8);
          }
        }

        const targetR = d.baseR * (1 + boost * 0.42);
        if (!reducedMotion) {
          d.vr = (d.vr + (targetR - d.r) * 0.22) * 0.68;
          d.r += d.vr;
          if (Math.abs(targetR - d.r) > 0.015 || Math.abs(d.vr) > 0.015) {
            animating = true;
          } else {
            d.r = targetR;
            d.vr = 0;
          }
        } else {
          d.r = d.baseR;
        }

        const rCol = Math.round(baseColor[0] + (glowColor[0] - baseColor[0]) * boost);
        const gCol = Math.round(baseColor[1] + (glowColor[1] - baseColor[1]) * boost);
        const bCol = Math.round(baseColor[2] + (glowColor[2] - baseColor[2]) * boost);
        const alpha = isDarkTheme ? 0.88 + boost * 0.12 : 0.92 + boost * 0.08;

        ctx.fillStyle = `rgba(${rCol},${gCol},${bCol},${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, Math.max(0.6, d.r), 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion && (pointer.active || animating)) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        rafId = 0;
      }
    };

    const ensureLoop = () => {
      if (cancelled || !isVisible || rafId) return;
      rafId = requestAnimationFrame(renderFrame);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      ensureLoop();
    };

    const onPointerLeave = () => {
      pointer.active = false;
      ensureLoop();
    };

    let hasBuilt = false;

    const init = () => {
      if (cancelled || hasBuilt) return;
      hasBuilt = true;
      buildDots();
      renderFrame();
    };

    const triggerBuild = () => {
      if (hasBuilt || cancelled) return;
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(init);
      } else {
        init();
      }
    };

    const themeObserver = new MutationObserver(() => {
      const nextDark = readThemeIsDark();
      if (nextDark !== isDarkTheme) {
        isDarkTheme = nextDark;
        if (hasBuilt && isVisible && !rafId) renderFrame();
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme'],
    });

    const resizeObserver = new ResizeObserver(() => {
      if (!hasBuilt) return;
      const nextW = Math.max(320, Math.round(container.getBoundingClientRect().width || window.innerWidth));
      if (Math.abs(nextW - cssW) < 4) return;
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        if (cancelled) return;
        buildDots();
        renderFrame();
      });
    });
    resizeObserver.observe(container);

    // Defer wordmark dot rasterization until Footer approaches viewport (0ms initial TBT)
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible) {
          if (!hasBuilt) triggerBuild();
          else if (dots.length > 0 && !rafId) renderFrame();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: '420px 0px', threshold: 0.01 }
    );
    visibilityObserver.observe(container);

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('pointercancel', onPointerLeave);

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('pointercancel', onPointerLeave);
    };
  }, [text]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative min-h-[135px] sm:min-h-[220px] w-full overflow-hidden select-none leading-none"
    >
      <canvas ref={canvasRef} className="block w-full" />
    </div>
  );
}
