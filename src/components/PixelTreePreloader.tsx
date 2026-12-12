'use client';

import { useEffect, useRef, useState } from 'react';

interface PixelCell {
  col: number;
  row: number;
  alpha: number;
  startAt: number; // normalized [0..0.72]
  duration: number; // normalized [0.18..0.32]
}

const GRID_SIZE = 56;
const BUILD_DURATION_MS = 1650;
const HOLD_AFTER_BUILT_MS = 480;
const FADE_DURATION_MS = 750;
const PIXEL_COLOR = '244, 241, 232'; // #f4f1e8 warm off-white matching pixel-loader

function easeOutBack(t: number): number {
  const c1 = 1.15;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

export default function PixelTreePreloader() {
  const treeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const noiseCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [phase, setPhase] = useState<'building' | 'fading' | 'done'>('building');

  const dismiss = () => {
    setPhase((prev) => (prev === 'building' ? 'fading' : prev));
  };

  useEffect(() => {
    if (phase === 'fading') {
      const t = setTimeout(() => setPhase('done'), FADE_DURATION_MS);
      return () => clearTimeout(t);
    }
  }, [phase]);

  useEffect(() => {
    if (phase === 'done') return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // 1. Draw subtle horizontal static dashes in backdrop (matching Image 1's texture)
    const noiseCanvas = noiseCanvasRef.current;
    if (noiseCanvas) {
      const nw = window.innerWidth;
      const nh = window.innerHeight;
      noiseCanvas.width = nw;
      noiseCanvas.height = nh;
      const nctx = noiseCanvas.getContext('2d');
      if (nctx) {
        nctx.clearRect(0, 0, nw, nh);
        const dashCount = Math.floor((nw * nh) / 950);
        for (let i = 0; i < dashCount; i++) {
          const x = Math.random() * nw;
          const y = Math.random() * nh;
          const len = 3 + Math.random() * 14;
          const alpha = 0.06 + Math.random() * 0.22;
          nctx.fillStyle = `rgba(244, 241, 232, ${alpha})`;
          nctx.fillRect(x, y, len, 1);
        }
      }
    }

    // 2. Load clean tree silhouette and drive pixel-by-pixel reveal on large canvas
    let rafId = 0;
    let holdTimer: ReturnType<typeof setTimeout> | null = null;
    const failsafeTimer = setTimeout(() => dismiss(), 4500);

    const img = new Image();
    img.src = '/assets/efek/tree-mask.png';

    img.onload = () => {
      const canvas = treeCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const displaySize = canvas.clientWidth || 540;
      canvas.width = Math.round(displaySize * dpr);
      canvas.height = Math.round(displaySize * dpr);

      // Sample tree-mask.png on GRID_SIZE x GRID_SIZE offscreen canvas
      const offscreen = document.createElement('canvas');
      offscreen.width = GRID_SIZE;
      offscreen.height = GRID_SIZE;
      const octx = offscreen.getContext('2d');
      if (!octx) return;

      octx.drawImage(img, 0, 0, GRID_SIZE, GRID_SIZE);
      const data = octx.getImageData(0, 0, GRID_SIZE, GRID_SIZE).data;

      const cells: PixelCell[] = [];
      for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col < GRID_SIZE; col++) {
          const idx = (row * GRID_SIZE + col) * 4;
          const lum = data[idx]; // grayscale mask luminance
          if (lum > 28) {
            // Boost branch luminance crisply so fine twigs stay prominent
            const boosted = Math.min(1, Math.pow(lum / 255, 0.62) * 1.15);
            cells.push({
              col,
              row,
              alpha: boosted,
              startAt: Math.random() * 0.72,
              duration: 0.18 + Math.random() * 0.14,
            });
          }
        }
      }

      // Scattered randomized reveal order matching 21st.dev @jeyajothi108/pixel-loader
      for (let i = cells.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cells[i], cells[j]] = [cells[j], cells[i]];
      }

      const startTime = performance.now();
      const cellPx = canvas.width / GRID_SIZE;
      const gap = Math.max(0.5, cellPx * 0.08); // Crisp pixel separation

      const renderFrame = (now: number) => {
        const elapsed = now - startTime;
        const tNorm = Math.min(1, elapsed / BUILD_DURATION_MS);

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < cells.length; i++) {
          const c = cells[i];
          if (tNorm < c.startAt) continue;

          const localT = Math.min(1, (tNorm - c.startAt) / c.duration);
          const scale = Math.min(1, Math.max(0, easeOutBack(localT)));

          const maxSquare = cellPx - gap;
          const side = maxSquare * scale;
          if (side <= 0.2) continue;

          const cx = (c.col + 0.5) * cellPx;
          const cy = (c.row + 0.5) * cellPx;

          ctx.fillStyle = `rgba(${PIXEL_COLOR}, ${c.alpha * Math.min(1, localT * 1.5)})`;
          ctx.fillRect(cx - side / 2, cy - side / 2, side, side);
        }

        if (tNorm < 1) {
          rafId = requestAnimationFrame(renderFrame);
        } else {
          // Hold built tree briefly then smoothly transition to the vortex hero
          holdTimer = setTimeout(() => dismiss(), HOLD_AFTER_BUILT_MS);
        }
      };

      rafId = requestAnimationFrame(renderFrame);
    };

    img.onerror = () => {
      dismiss();
    };

    return () => {
      document.body.style.overflow = prevOverflow;
      if (rafId) cancelAnimationFrame(rafId);
      if (holdTimer) clearTimeout(holdTimer);
      clearTimeout(failsafeTimer);
    };
  }, [phase === 'done']);

  if (phase === 'done') return null;

  return (
    <div
      onClick={dismiss}
      role="status"
      aria-label="Memuat portofolio"
      className={`fixed inset-0 z-[99998] flex items-center justify-center bg-[#040406] cursor-pointer select-none transition-all duration-700 ease-out ${
        phase === 'fading' ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Subtle horizontal static grain background from tree image */}
      <canvas
        ref={noiseCanvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
      />

      {/* Soft ambient monochrome backlight glow behind the tree */}
      <div
        aria-hidden="true"
        className="absolute w-[70vmin] h-[70vmin] rounded-full bg-white/[0.04] blur-3xl pointer-events-none"
      />

      {/* Big Pixel-by-Pixel Tree Loader Canvas */}
      <div className="relative z-10 w-[90vw] max-w-[640px] max-h-[84vh] aspect-square flex items-center justify-center">
        <canvas
          ref={treeCanvasRef}
          aria-hidden="true"
          className="block w-full h-full drop-shadow-[0_0_32px_rgba(244,241,232,0.12)]"
        />
      </div>

      {/* Ultra-minimal unobtrusive bottom hint */}
      <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-mono tracking-[0.32em] uppercase text-neutral-500/80">
        Tap to enter
      </span>
    </div>
  );
}
