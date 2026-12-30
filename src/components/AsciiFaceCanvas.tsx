'use client';

import { useEffect, useRef, useState } from 'react';

// 16-level photographic ASCII ramp from sparse to dense
const ASCII_RAMP = ' .,:;i1tfLCG08@#';
const SCRAMBLE_CHARS = '.,:;i1tfLCG08@#&$';

interface CrownTechNode {
  name: string;
  logo: string;
  invertInDark?: boolean;
  tier: 'band' | 'mid' | 'tall';
  angleOffset: number;
}

// 12 tech icons forming the circular crown base band
const BAND_TECH = [
  { name: 'PHP', logo: '/assets/logos/php.svg', invertInDark: false },
  { name: 'MySQL', logo: '/assets/logos/mysql.svg', invertInDark: false },
  { name: 'Supabase', logo: '/assets/logos/supabase.svg', invertInDark: false },
  { name: 'Prisma', logo: '/assets/logos/prisma.svg', invertInDark: true },
  { name: 'Express', logo: '/assets/logos/express.svg', invertInDark: true },
  { name: 'FastAPI', logo: '/assets/logos/fastapi.svg', invertInDark: false },
  { name: 'Python', logo: '/assets/logos/python.svg', invertInDark: false },
  { name: 'Astro', logo: '/assets/logos/astro.svg', invertInDark: true },
  { name: 'Kotlin', logo: '/assets/logos/kotlin.svg', invertInDark: false },
  { name: 'Expo', logo: '/assets/logos/expo.svg', invertInDark: true },
  { name: 'Git', logo: '/assets/logos/git.svg', invertInDark: false },
  { name: 'GitHub', logo: '/assets/logos/github.svg', invertInDark: true },
] as const;

// 8 tech icons forming alternating tall & medium flared crown peaks
const PEAK_TECH = [
  { name: 'Laravel', logo: '/assets/logos/laravel.svg', invertInDark: false, tier: 'tall' as const },
  { name: 'Tailwind CSS', logo: '/assets/logos/tailwindcss.svg', invertInDark: false, tier: 'mid' as const },
  { name: 'Next.js', logo: '/assets/logos/nextjs.svg', invertInDark: true, tier: 'tall' as const },
  { name: 'PostgreSQL', logo: '/assets/logos/postgresql.svg', invertInDark: false, tier: 'mid' as const },
  { name: 'React', logo: '/assets/logos/react.svg', invertInDark: false, tier: 'tall' as const },
  { name: 'Three.js', logo: '/assets/logos/threejs.svg', invertInDark: true, tier: 'mid' as const },
  { name: 'TypeScript', logo: '/assets/logos/typescript.svg', invertInDark: false, tier: 'tall' as const },
  { name: 'Figma', logo: '/assets/logos/figma.svg', invertInDark: false, tier: 'mid' as const },
] as const;

const CROWN_NODES: CrownTechNode[] = [
  ...BAND_TECH.map((item, idx) => ({
    ...item,
    tier: 'band' as const,
    angleOffset: (idx / BAND_TECH.length) * Math.PI * 2,
  })),
  ...PEAK_TECH.map((item, idx) => ({
    ...item,
    angleOffset: (idx / PEAK_TECH.length) * Math.PI * 2,
  })),
];

interface AsciiCell {
  hx: number;
  hy: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  lum: number;
  lightInk: number;
  darkCharIdx: number;
  lightCharIdx: number;
  darkR: number;
  darkG: number;
  darkB: number;
  lightR: number;
  lightG: number;
  lightB: number;
  alpha: number;
  seed: number;
}

interface AsciiFaceCanvasProps {
  imageSrc?: string;
  className?: string;
}

export default function AsciiFaceCanvas({
  imageSrc = '/assets/images/footer-face.webp',
  className = '',
}: AsciiFaceCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const crownItemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const crownHoverRef = useRef(false);
  const [ready, setReady] = useState(false);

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
    let isVisible = false;
    let canvasDirty = true;
    let cells: AsciiCell[] = [];
    let cssW = 460;
    let faceH = 540;
    let crownTopPad = 94;
    let totalH = 634;
    let fontSize = 6.0;
    let crownAngle = 0.28;
    let crownSpeed = 0.38;
    let lastFrameTime = performance.now();

    const readThemeIsDark = () => {
      const root = document.documentElement;
      return root.classList.contains('dark') || root.getAttribute('data-theme') === 'dark';
    };
    let isDarkTheme = readThemeIsDark();

    const pointer = {
      active: false,
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      lastX: -9999,
      lastY: -9999,
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    let hasStartedLoad = false;

    // Pure 3D crown-silhouette positioning formed exclusively by tech stack badges
    const updateCrownPositions = (angle: number) => {
      const cx = cssW * 0.5;
      const baseRx = cssW * 0.315;
      const baseRy = baseRx * 0.24;
      const bandY = crownTopPad + cssW * 0.055;
      const midRise = cssW * 0.09;
      const tallRise = cssW * 0.148;
      const tilt = -0.055;
      const tiltCos = Math.cos(tilt);
      const tiltSin = Math.sin(tilt);

      for (let i = 0; i < CROWN_NODES.length; i++) {
        const el = crownItemRefs.current[i];
        if (!el) continue;

        const node = CROWN_NODES[i];
        const theta = angle + node.angleOffset;
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);

        const rScale = node.tier === 'tall' ? 1.18 : node.tier === 'mid' ? 1.09 : 1.0;
        const yLocal =
          node.tier === 'tall'
            ? bandY - tallRise
            : node.tier === 'mid'
            ? bandY - midRise
            : bandY;

        const rawX = cosT * baseRx * rScale;
        const rawY = yLocal + sinT * baseRy * rScale;
        const relY = rawY - bandY;

        const x = cx + (rawX * tiltCos - relY * tiltSin);
        const y = bandY + (rawX * tiltSin + relY * tiltCos);

        const depth = (sinT + 1) * 0.5;
        const scale = 0.7 + depth * 0.34;
        const minOpacity = node.tier === 'band' ? (isDarkTheme ? 0.36 : 0.62) : isDarkTheme ? 0.48 : 0.74;
        const opacity = minOpacity + depth * (1 - minOpacity);

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        // Back icons pass behind the ASCII hair (z-0); front icons sweep in front (z-20..22)
        if (sinT < 0) {
          el.style.zIndex = node.tier === 'band' ? '0' : '1';
        } else {
          el.style.zIndex = node.tier === 'tall' ? '22' : node.tier === 'mid' ? '21' : '20';
        }
      }
    };

    const buildCellsFromImage = () => {
      const rect = container.getBoundingClientRect();
      cssW = Math.max(300, Math.min(480, Math.round(rect.width || 460)));
      faceH = Math.round(cssW * 1.18);
      crownTopPad = Math.round(cssW * 0.24);
      totalH = faceH + crownTopPad;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(totalH * dpr);
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${totalH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.round(cssW / 5.1);
      const rows = Math.round(faceH / 5.75);
      const cellW = cssW / cols;
      const cellH = faceH / rows;
      fontSize = Math.max(5.4, cellH * 1.08);

      const off = document.createElement('canvas');
      off.width = cols;
      off.height = rows;
      const offCtx = off.getContext('2d', { willReadFrequently: true });
      if (!offCtx) return;

      const sy = img.naturalHeight * 0.08;
      const sh = img.naturalHeight * 0.78;
      const sw = Math.min(img.naturalWidth * 0.88, sh * (cssW / faceH));
      const faceCenterX = img.naturalWidth * 0.542;
      const sx = Math.max(0, Math.min(img.naturalWidth - sw, faceCenterX - sw * 0.5));

      offCtx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
      const { data } = offCtx.getImageData(0, 0, cols, rows);

      const lumGrid = new Float32Array(cols * rows);
      const warmGrid = new Float32Array(cols * rows);
      for (let i = 0; i < cols * rows; i++) {
        const r = data[i * 4] / 255;
        const g = data[i * 4 + 1] / 255;
        const b = data[i * 4 + 2] / 255;
        lumGrid[i] = 0.299 * r + 0.587 * g + 0.114 * b;
        warmGrid[i] = r - b;
      }

      const isBg = new Uint8Array(cols * rows);
      const queue = new Int32Array(cols * rows);
      let qHead = 0;
      let qTail = 0;

      const isBackdropPixel = (x: number, y: number): boolean => {
        const idx = y * cols + x;
        const u = x / (cols - 1);
        const v = y / (rows - 1);

        const dxCore = (u - 0.5) / 0.25;
        const dyCore = (v - 0.52) / 0.29;
        if (dxCore * dxCore + dyCore * dyCore < 1.0) return false;

        const lum = lumGrid[idx];
        const warm = warmGrid[idx];

        const inHeadBounds = Math.hypot((u - 0.5) / 0.37, (v - 0.54) / 0.44) < 1.0;
        const isGoldWallFrame = u < 0.22 && v < 0.43;
        if (inHeadBounds && !isGoldWallFrame && warm > 0.068 && lum > 0.16 && lum < 0.78) {
          return false;
        }

        if (warm < 0.045 && lum > 0.24) return true;
        if (v > 0.74 && lum > 0.58 && warm < 0.065) return true;
        if (isGoldWallFrame) return true;
        if ((u < 0.18 || u > 0.83) && warm < 0.06) return true;
        if (u > 0.71 && v > 0.54 && warm < 0.055) return true;
        if (u < 0.28 && v > 0.64 && warm < 0.055) return true;

        return false;
      };

      const enqueue = (x: number, y: number) => {
        if (x < 0 || x >= cols || y < 0 || y >= rows) return;
        const idx = y * cols + x;
        if (isBg[idx]) return;
        if (!isBackdropPixel(x, y)) return;
        isBg[idx] = 1;
        queue[qTail++] = idx;
      };

      for (let x = 0; x < cols; x++) {
        enqueue(x, 0);
        enqueue(x, 1);
        enqueue(x, rows - 1);
        enqueue(x, rows - 2);
      }
      for (let y = 0; y < rows; y++) {
        enqueue(0, y);
        enqueue(1, y);
        enqueue(cols - 1, y);
        enqueue(cols - 2, y);
      }

      while (qHead < qTail) {
        const cur = queue[qHead++];
        const cx = cur % cols;
        const cy = (cur - cx) / cols;
        enqueue(cx - 1, cy);
        enqueue(cx + 1, cy);
        enqueue(cx, cy - 1);
        enqueue(cx, cy + 1);
      }

      const isBgClean = new Uint8Array(isBg);
      for (let y = 1; y < rows - 1; y++) {
        for (let x = 1; x < cols - 1; x++) {
          const idx = y * cols + x;
          if (isBg[idx]) continue;
          if (
            isBg[idx - 1] ||
            isBg[idx + 1] ||
            isBg[idx - cols] ||
            isBg[idx + cols]
          ) {
            if (warmGrid[idx] < 0.055 && lumGrid[idx] > 0.3) {
              isBgClean[idx] = 1;
            }
          }
        }
      }

      const headLums: number[] = [];
      const maskAlpha = new Float32Array(cols * rows);

      for (let y = 0; y < rows; y++) {
        const v = y / (rows - 1);
        for (let x = 0; x < cols; x++) {
          const idx = y * cols + x;
          if (isBgClean[idx]) continue;

          const u = x / (cols - 1);
          const dHair = Math.hypot((u - 0.5) / 0.35, (v - 0.34) / 0.33);
          const dFace = Math.hypot((u - 0.5) / 0.33, (v - 0.54) / 0.34);
          const dEarL = Math.hypot((u - 0.19) / 0.08, (v - 0.51) / 0.11);
          const dEarR = Math.hypot((u - 0.81) / 0.08, (v - 0.5) / 0.11);
          const dNeck = Math.hypot((u - 0.5) / 0.22, (v - 0.88) / 0.15);
          const dMin = Math.min(dHair, dFace, dEarL, dEarR, dNeck);

          if (dMin > 1.03) continue;
          let alpha = dMin > 0.87 ? 1 - (dMin - 0.87) / 0.16 : 1;

          if (v > 0.86) {
            alpha *= Math.max(0, 1 - (v - 0.86) / 0.14);
          }
          if (v > 0.78 && warmGrid[idx] < 0.05 && lumGrid[idx] > 0.52) {
            continue;
          }

          if (alpha <= 0.08) continue;
          maskAlpha[idx] = alpha;
          headLums.push(lumGrid[idx]);
        }
      }

      for (let y = 1; y < rows - 1; y++) {
        for (let x = 1; x < cols - 1; x++) {
          const idx = y * cols + x;
          if (maskAlpha[idx] <= 0.08) continue;
          const neighbors =
            (maskAlpha[idx - 1] > 0.08 ? 1 : 0) +
            (maskAlpha[idx + 1] > 0.08 ? 1 : 0) +
            (maskAlpha[idx - cols] > 0.08 ? 1 : 0) +
            (maskAlpha[idx + cols] > 0.08 ? 1 : 0);
          if (neighbors < 2) {
            maskAlpha[idx] = 0;
          }
        }
      }

      headLums.sort((a, b) => a - b);
      const pLow = headLums[Math.floor(headLums.length * 0.03)] ?? 0.08;
      const pHigh = headLums[Math.floor(headLums.length * 0.96)] ?? 0.76;
      const lumSpan = Math.max(0.2, pHigh - pLow);

      // 5x5 local mean luminance to isolate facial features (eyes, glasses, nose, lips) cleanly in Light Mode
      const localAvg = new Float32Array(cols * rows);
      for (let y = 0; y < rows; y++) {
        const y0 = Math.max(0, y - 2);
        const y1 = Math.min(rows - 1, y + 2);
        for (let x = 0; x < cols; x++) {
          const x0 = Math.max(0, x - 2);
          const x1 = Math.min(cols - 1, x + 2);
          let sum = 0;
          let cnt = 0;
          for (let yy = y0; yy <= y1; yy++) {
            const rowOff = yy * cols;
            for (let xx = x0; xx <= x1; xx++) {
              sum += lumGrid[rowOff + xx];
              cnt++;
            }
          }
          localAvg[y * cols + x] = sum / cnt;
        }
      }

      const nextCells: AsciiCell[] = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const idx = y * cols + x;
          const alpha = maskAlpha[idx];
          if (alpha <= 0.08) continue;

          const centerL = lumGrid[idx];
          const hasNeighbors = x > 0 && x < cols - 1 && y > 0 && y < rows - 1;
          const avgNeighbor = hasNeighbors
            ? (lumGrid[idx - 1] +
                lumGrid[idx + 1] +
                lumGrid[idx - cols] +
                lumGrid[idx + cols]) *
              0.25
            : centerL;
          const sharpened = centerL + (centerL - avgNeighbor) * 0.24;

          const stretched = Math.max(0, Math.min(1, (sharpened - pLow) / lumSpan));
          const toned = 0.13 + Math.pow(stretched, 0.86) * 0.87;

          // Light-mode portrait ink: gently equalize the bright window-lit right half of the photo,
          // then apply strong local feature & edge ink so BOTH eyes, glasses, nose, and jaw stay crisp on light ground
          const uPos = x / (cols - 1);
          const vPos = y / (rows - 1);
          const windowGlareComp = Math.max(0, (uPos - 0.34) * 0.28) * (vPos > 0.24 && vPos < 0.85 ? 1 : 0.45);
          const rawStretched = Math.max(
            0,
            Math.min(1, (centerL - pLow) / lumSpan - windowGlareComp)
          );
          const localDark = Math.max(0, localAvg[idx] - centerL);
          const gx = hasNeighbors ? lumGrid[idx + 1] - lumGrid[idx - 1] : 0;
          const gy = hasNeighbors ? lumGrid[idx + cols] - lumGrid[idx - cols] : 0;
          const edgeMag = Math.hypot(gx, gy);
          const globalDark = Math.pow(1 - rawStretched, 0.72);
          const featureInk = Math.min(0.72, localDark * 4.4 + edgeMag * 1.85);
          const ink = Math.min(1, Math.max(0.28, globalDark * 0.74 + featureInk));

          const darkCharIdx = Math.min(
            ASCII_RAMP.length - 1,
            Math.max(1, Math.round(toned * (ASCII_RAMP.length - 1)))
          );
          const lightCharIdx = Math.min(
            ASCII_RAMP.length - 1,
            Math.max(5, Math.round(ink * (ASCII_RAMP.length - 1)))
          );

          const rRaw = data[idx * 4];
          const gRaw = data[idx * 4 + 1];
          const bRaw = data[idx * 4 + 2];

          const monoDark = Math.round(42 + toned * 208);
          const darkR = Math.min(255, Math.round(monoDark * 0.8 + rRaw * 0.2));
          const darkG = Math.min(255, Math.round(monoDark * 0.8 + gRaw * 0.2));
          const darkB = Math.min(255, Math.round(monoDark * 0.8 + bRaw * 0.2));

          // Deep crisp obsidian-to-charcoal ink so no facial region fades into pale gray
          const monoLight = Math.round(78 - Math.pow(ink, 0.82) * 72);
          const lightR = Math.max(5, Math.min(76, monoLight));
          const lightG = Math.max(5, Math.min(78, monoLight));
          const lightB = Math.max(8, Math.min(84, monoLight + 4));

          nextCells.push({
            hx: (x + 0.5) * cellW,
            hy: crownTopPad + (y + 0.5) * cellH,
            ox: 0,
            oy: 0,
            vx: 0,
            vy: 0,
            lum: toned,
            lightInk: ink,
            darkCharIdx,
            lightCharIdx,
            darkR,
            darkG,
            darkB,
            lightR,
            lightG,
            lightB,
            alpha,
            seed: ((x * 73 + y * 151) % 97) / 97,
          });
        }
      }

      cells = nextCells;
      canvasDirty = true;
      updateCrownPositions(crownAngle);
      setReady(true);
    };

    const renderFrame = (time: number) => {
      if (cancelled) return;
      if (!isVisible) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (time - lastFrameTime) * 0.001));
      lastFrameTime = time;

      if (!reducedMotion) {
        const targetSpeed = crownHoverRef.current ? 0.09 : 0.38;
        crownSpeed += (targetSpeed - crownSpeed) * 0.08;
        crownAngle += crownSpeed * dt;
        updateCrownPositions(crownAngle);
      }

      // Skip expensive 4,500-cell fillText redraws when face is idle (crown CSS transforms still run at 60/120fps)
      if (canvasDirty || pointer.active) {
        ctx.clearRect(0, 0, cssW, totalH);
        const fontWeight = isDarkTheme ? 600 : 700;
        ctx.font = `${fontWeight} ${fontSize.toFixed(1)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const radius = Math.min(136, cssW * 0.29);
        const radiusSq = radius * radius;
        const spring = 0.088;
        const damping = 0.8;
        const tSec = time * 0.001;

        const accentR = isDarkTheme ? 249 : 200;
        const accentG = isDarkTheme ? 115 : 62;
        const accentB = isDarkTheme ? 22 : 9;

        let anyMoving = false;

        for (let i = 0; i < cells.length; i++) {
          const c = cells[i];
          let energy = 0;

          if (!reducedMotion) {
            if (pointer.active) {
              const dx = c.hx + c.ox - pointer.x;
              const dy = c.hy + c.oy - pointer.y;
              const distSq = dx * dx + dy * dy;

              if (distSq < radiusSq && distSq > 0.01) {
                const dist = Math.sqrt(distSq);
                const falloff = 1 - dist / radius;
                const push = falloff * falloff * 5.0;
                c.vx += (dx / dist) * push + pointer.vx * falloff * 0.18;
                c.vy += (dy / dist) * push + pointer.vy * falloff * 0.18;
                energy = falloff;
              }
            }

            c.vx += -c.ox * spring;
            c.vy += -c.oy * spring;
            c.vx *= damping;
            c.vy *= damping;
            c.ox += c.vx;
            c.oy += c.vy;

            const disp = Math.hypot(c.ox, c.oy);
            if (disp <= 0.04 && Math.abs(c.vx) <= 0.02 && Math.abs(c.vy) <= 0.02) {
              c.ox = 0;
              c.oy = 0;
              c.vx = 0;
              c.vy = 0;
            } else {
              anyMoving = true;
            }

            energy = Math.min(1, Math.max(energy, disp / 18));
          }

          let glyph = ASCII_RAMP[isDarkTheme ? c.darkCharIdx : c.lightCharIdx];
          if (!reducedMotion && energy > 0.18) {
            const shift = Math.floor(tSec * 16 + c.seed * 14 + energy * 10) % SCRAMBLE_CHARS.length;
            glyph = SCRAMBLE_CHARS[shift];
          }

          let r = isDarkTheme ? c.darkR : c.lightR;
          let g = isDarkTheme ? c.darkG : c.lightG;
          let b = isDarkTheme ? c.darkB : c.lightB;
          if (energy > 0.06) {
            const mix = Math.min(0.88, energy * 0.9);
            r = Math.round(r + (accentR - r) * mix);
            g = Math.round(g + (accentG - g) * mix);
            b = Math.round(b + (accentB - b) * mix);
          }

          const alpha = isDarkTheme
            ? Math.min(1, c.alpha * (0.4 + c.lum * 0.6 + energy * 0.25))
            : Math.min(1, c.alpha * (0.74 + c.lightInk * 0.26 + energy * 0.2));
          ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(2)})`;
          ctx.fillText(glyph, c.hx + c.ox, c.hy + c.oy);
        }

        canvasDirty = anyMoving;
        pointer.vx *= 0.72;
        pointer.vy *= 0.72;
      }

      if (!reducedMotion && isVisible) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        rafId = 0;
      }
    };

    const ensureLoop = () => {
      if (cancelled || !isVisible || rafId) return;
      lastFrameTime = performance.now();
      rafId = requestAnimationFrame(renderFrame);
    };

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const nx = clientX - rect.left;
      const ny = clientY - rect.top;
      if (pointer.active) {
        pointer.vx = Math.max(-24, Math.min(24, nx - pointer.lastX));
        pointer.vy = Math.max(-24, Math.min(24, ny - pointer.lastY));
      } else {
        pointer.vx = 0;
        pointer.vy = 0;
      }
      pointer.x = nx;
      pointer.y = ny;
      pointer.lastX = nx;
      pointer.lastY = ny;
      pointer.active = true;
      canvasDirty = true;
      ensureLoop();
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.vx = 0;
      pointer.vy = 0;
      canvasDirty = true;
      ensureLoop();
    };

    const handleLoad = () => {
      if (cancelled) return;
      buildCellsFromImage();
      lastFrameTime = performance.now();
      renderFrame(lastFrameTime);
    };

    const startImageLoad = () => {
      if (hasStartedLoad || cancelled) return;
      hasStartedLoad = true;
      img.addEventListener('load', handleLoad);
      img.src = imageSrc;
      if (img.complete && img.naturalWidth > 0) {
        handleLoad();
      }
    };

    const themeObserver = new MutationObserver(() => {
      const nextDark = readThemeIsDark();
      if (nextDark !== isDarkTheme) {
        isDarkTheme = nextDark;
        canvasDirty = true;
        if (cells.length > 0 && isVisible && !rafId) {
          renderFrame(performance.now());
        }
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme'],
    });

    const resizeObserver = new ResizeObserver(() => {
      if (cancelled || !hasStartedLoad || !img.complete || img.naturalWidth === 0) return;
      const nextW = Math.max(
        300,
        Math.min(480, Math.round(container.getBoundingClientRect().width || 460))
      );
      if (Math.abs(nextW - cssW) < 2) return;
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        if (cancelled) return;
        buildCellsFromImage();
        renderFrame(performance.now());
      });
    });
    resizeObserver.observe(container);

    // Defer image fetch & 4,500-cell rasterization until Footer approaches viewport (0ms initial TBT)
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible) {
          if (!hasStartedLoad) {
            startImageLoad();
          } else if (cells.length > 0) {
            lastFrameTime = performance.now();
            ensureLoop();
            if (reducedMotion) renderFrame(lastFrameTime);
          }
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: '120px 0px', threshold: 0.01 }
    );
    visibilityObserver.observe(container);

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerdown', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('pointercancel', onPointerLeave);

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      img.removeEventListener('load', handleLoad);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('pointercancel', onPointerLeave);
    };
  }, [imageSrc]);

  return (
    <div
      ref={containerRef}
      className={`relative mx-auto flex min-h-[420px] sm:min-h-[560px] w-full max-w-[480px] flex-col items-center justify-center ${className}`}
    >
      {/* Pure 20-Icon 3D Crown Silhouette (12 base-ring icons + 8 alternating tall/mid peak icons) */}
      <div
        aria-label="Siluet mahkota 3D berputar yang dibentuk dari 20 ikon tech stack"
        className="pointer-events-none absolute inset-0"
      >
        {CROWN_NODES.map((node, idx) => {
          const boxSize =
            node.tier === 'tall'
              ? 'h-9 w-9 sm:h-10 sm:w-10 rounded-[12px]'
              : node.tier === 'mid'
              ? 'h-8 w-8 sm:h-9 sm:w-9 rounded-[11px]'
              : 'h-7 w-7 sm:h-[30px] sm:w-[30px] rounded-[9px]';
          const iconSize =
            node.tier === 'tall'
              ? 'h-[19px] w-[19px]'
              : node.tier === 'mid'
              ? 'h-[16px] w-[16px]'
              : 'h-[14px] w-[14px]';

          return (
            <div
              key={`${node.tier}-${node.name}`}
              ref={(el) => {
                crownItemRefs.current[idx] = el;
              }}
              onMouseEnter={() => {
                crownHoverRef.current = true;
              }}
              onMouseLeave={() => {
                crownHoverRef.current = false;
              }}
              style={{ opacity: 0 }}
              className="group pointer-events-auto absolute top-0 left-0 will-change-transform"
            >
              <div
                title={node.name}
                className={`flex items-center justify-center border border-black/20 bg-white shadow-[0_6px_18px_rgba(9,9,11,0.18)] ring-1 ring-black/[0.04] transition-[border-color,transform,box-shadow] duration-200 hover:border-[var(--accent)] hover:scale-115 dark:border-white/16 dark:bg-[#16161c]/95 dark:ring-0 dark:shadow-[0_10px_24px_rgba(0,0,0,0.68)] ${boxSize}`}
              >
                <img
                  src={node.logo}
                  alt={node.name}
                  width={18}
                  height={18}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className={`object-contain ${iconSize} ${
                    node.invertInDark ? 'dark:invert' : ''
                  }`}
                />
              </div>

              <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--text-primary)] opacity-0 shadow-sm transition-opacity duration-150 group-hover:opacity-100">
                {node.name}
              </span>
            </div>
          );
        })}
      </div>

      {/* Main Interactive ASCII Portrait Canvas layered cleanly at z-10 */}
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Potret ASCII interaktif Adha Rafi Nurfaiz dengan siluet mahkota berputar dari 20 ikon tech stack"
        className={`relative z-10 block cursor-crosshair touch-pan-y select-none transition-opacity duration-500 ${
          ready ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
