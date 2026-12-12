'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, RotateCcw, X } from 'lucide-react';
import { DEFAULT_PORTFOLIO_PROJECTS } from '@/data/projects';
import { DEFAULT_PORTFOLIO_ACHIEVEMENTS } from '@/data/achievements';

interface SpatialWork {
  id: string;
  indexLabel: string;
  title: string;
  scope: string;
  desc: string;
  tags: string[];
  year: string;
  image?: string;
  href: string;
  ctaLabel: string;
  accent: [string, string];
}

interface MosaicTile {
  // Normalized hero portrait coordinates around center (-1..1)
  hx: number;
  hy: number;
  hz: number;
  hSize: number;
  hAlpha: number;
  // Deep 3D tunnel coordinates when scrolled
  tx: number;
  ty: number;
  tz: number;
  tSize: number;
  spriteIdx: number;
}

interface FeaturedCard3D {
  workIndex: number;
  tx: number;
  ty: number;
  tz: number;
  hx: number;
  hy: number;
  hz: number;
}

interface ScreenHitBox {
  workIndex: number;
  x: number;
  y: number;
  w: number;
  h: number;
  depth: number;
}

const FOCAL_LENGTH = 540;
const TUNNEL_START_Z = 720;
const TUNNEL_STEP_Z = 660;

function clamp(v: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, v));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// Deterministic pseudo-random so 3D cloud layout stays stable across renders
function seeded(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function buildWorks(): SpatialWork[] {
  const accents: [string, string][] = [
    ['#10b981', '#065f46'],
    ['#3b82f6', '#1e3a8a'],
    ['#f59e0b', '#78350f'],
    ['#a855f7', '#4c1d95'],
    ['#06b6d4', '#164e63'],
    ['#f43f5e', '#881337'],
    ['#6366f1', '#312e81'],
    ['#14b8a6', '#134e4a'],
  ];

  const projectWorks: SpatialWork[] = DEFAULT_PORTFOLIO_PROJECTS.map((p, i) => ({
    id: p.id,
    indexLabel: String(i + 1).padStart(3, '0'),
    title: p.title.split('—')[0].trim(),
    scope: p.categoryBadge.replace(/•/g, '·').toLowerCase(),
    desc: p.desc,
    tags: p.tags,
    year: '2025',
    image: p.image || undefined,
    href: p.primaryBtnUrl,
    ctaLabel: p.primaryBtnText,
    accent: accents[i % accents.length],
  }));

  const milestoneWorks: SpatialWork[] = DEFAULT_PORTFOLIO_ACHIEVEMENTS.slice(0, 3).map(
    (a, i) => ({
      id: a.id,
      indexLabel: String(projectWorks.length + i + 1).padStart(3, '0'),
      title: a.title,
      scope: a.subtitle,
      desc: a.desc,
      tags: a.tags.map((t) => t.replace(/^[^\w]+/, '').trim()),
      year: a.year,
      image: a.image || undefined,
      href: a.category === 'esport' ? 'https://www.instagram.com/rafiiwow_' : 'https://github.com/AdhaRafi',
      ctaLabel: a.category === 'esport' ? 'Instagram ↗' : 'GitHub Profile',
      accent: accents[(projectWorks.length + i) % accents.length],
    })
  );

  return [...projectWorks, ...milestoneWorks];
}

// Generate rich jewel-toned micro-thumbnail sprites for the portrait mosaic & ambient cloud
function createSpriteAtlas(loadedImages: HTMLImageElement[]): HTMLCanvasElement[] {
  const sprites: HTMLCanvasElement[] = [];
  const size = 44;

  // First include real portfolio thumbnails
  for (const img of loadedImages) {
    if (!img.complete || img.naturalWidth === 0) continue;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    if (!ctx) continue;
    const s = Math.min(img.naturalWidth, img.naturalHeight);
    const sx = (img.naturalWidth - s) / 2;
    const sy = (img.naturalHeight - s) / 2;
    ctx.drawImage(img, sx, sy, s, s, 0, 0, size, size);
    sprites.push(c);
  }

  // Add crisp procedural UI/brand mockup tiles matching Vadim's colorful mosaic shimmer
  const palettes: [string, string, string][] = [
    ['#0f172a', '#38bdf8', '#e0f2fe'],
    ['#052e16', '#34d399', '#d1fae5'],
    ['#1e1b4b', '#818cf8', '#e0e7ff'],
    ['#3b0764', '#c084fc', '#f3e8ff'],
    ['#451a03', '#fbbf24', '#fef3c7'],
    ['#111827', '#f43f5e', '#ffe4e6'],
    ['#f8fafc', '#0f172a', '#38bdf8'],
    ['#18181b', '#22d3ee', '#ffffff'],
    ['#172554', '#60a5fa', '#ffffff'],
    ['#064e3b', '#6ee7b7', '#ecfdf5'],
    ['#27272a', '#e4e4e7', '#a1a1aa'],
    ['#4c0519', '#fb7185', '#fff1f2'],
  ];

  palettes.forEach(([bg, accent, fg], idx) => {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);

    if (idx % 3 === 0) {
      // Mini dashboard/UI tile
      ctx.fillStyle = accent;
      ctx.fillRect(5, 6, size - 10, 12);
      ctx.fillStyle = fg;
      ctx.globalAlpha = 0.7;
      ctx.fillRect(5, 22, 16, 4);
      ctx.fillRect(5, 30, 26, 4);
      ctx.globalAlpha = 1;
    } else if (idx % 3 === 1) {
      // Geometric brand emblem tile
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(size / 2 + 4, size / 2 - 4, 5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Split editorial poster tile
      const grad = ctx.createLinearGradient(0, 0, size, size);
      grad.addColorStop(0, accent);
      grad.addColorStop(1, bg);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = fg;
      ctx.fillRect(6, size - 12, size - 12, 4);
    }

    sprites.push(c);
  });

  return sprites;
}

// Create high-resolution fallback cover canvas for works without a screenshot image
function createEditorialCover(work: SpatialWork): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 480;
  c.height = 310;
  const ctx = c.getContext('2d');
  if (!ctx) return c;

  const grad = ctx.createLinearGradient(0, 0, 480, 310);
  grad.addColorStop(0, work.accent[1]);
  grad.addColorStop(0.55, '#0c0c12');
  grad.addColorStop(1, '#050507');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 480, 310);

  // Subtle architectural grid lines
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 1;
  for (let x = 40; x < 480; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 310);
    ctx.stroke();
  }
  for (let y = 40; y < 310; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(480, y);
    ctx.stroke();
  }

  // Accent orb
  const rad = ctx.createRadialGradient(360, 88, 10, 360, 88, 140);
  rad.addColorStop(0, `${work.accent[0]}55`);
  rad.addColorStop(1, 'transparent');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, 480, 310);

  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.font = '500 12px monospace';
  ctx.fillText(`NO. ${work.indexLabel}  /  ${work.year}`, 32, 46);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'italic 600 34px Georgia, serif';
  ctx.fillText(work.title.slice(0, 22), 32, 225);

  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  ctx.font = '400 13px sans-serif';
  ctx.fillText(work.scope.slice(0, 46), 32, 256);

  return c;
}

export default function VadimPortfolioExperience() {
  const works = useMemo(() => buildWorks(), []);
  const totalWorks = works.length;

  const runwayRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hitBoxesRef = useRef<ScreenHitBox[]>([]);
  const hoveredWorkRef = useRef<number | null>(null);
  const activeWorkRef = useRef(0);
  const scrollPRef = useRef(0);

  const [inTunnel, setInTunnel] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedWork, setSelectedWork] = useState<SpatialWork | null>(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [localTime, setLocalTime] = useState('--:--');
  const [signatureDrawn, setSignatureDrawn] = useState(false);

  // Live Purwokerto WIB clock matching Vadim's live location header
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setLocalTime(formatted);
      } catch {
        setLocalTime('WIB');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 20000);
    return () => clearInterval(id);
  }, []);

  // Trigger liquid-ink signature reveal shortly after mount
  useEffect(() => {
    const id = setTimeout(() => setSignatureDrawn(true), 120);
    return () => clearTimeout(id);
  }, []);

  const scrollToTunnel = useCallback(() => {
    const runway = runwayRef.current;
    if (!runway) return;
    const maxScroll = Math.max(1, runway.offsetHeight - window.innerHeight);
    window.scrollTo({ top: maxScroll * 0.16, behavior: 'smooth' });
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Main 3D Portrait Mosaic -> 3D Tunnel Fly-Through Canvas Renderer
  useEffect(() => {
    const canvas = canvasRef.current;
    const runway = runwayRef.current;
    if (!canvas || !runway) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let disposed = false;
    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    resize();
    window.addEventListener('resize', resize);

    // Subtle deep-space background stars
    const stars = Array.from({ length: 130 }, (_, i) => ({
      x: seeded(i + 1) * 2 - 1,
      y: seeded(i + 101) * 2 - 1,
      r: 0.55 + seeded(i + 201) * 1.15,
      a: 0.12 + seeded(i + 301) * 0.35,
      twinkle: seeded(i + 401) * Math.PI * 2,
    }));

    // Build featured 3D work cards positioned chronologically down the flight corridor
    const maxTunnelZ = TUNNEL_START_Z + (totalWorks - 1) * TUNNEL_STEP_Z;
    const featuredCards: FeaturedCard3D[] = works.map((_, i) => {
      const side = i % 2 === 0 ? -1 : 1;
      return {
        workIndex: i,
        hx: (seeded(i * 19 + 3) - 0.5) * 0.32,
        hy: (seeded(i * 23 + 7) - 0.5) * 0.42,
        hz: 20 + i * 8,
        tx: side * (58 + seeded(i * 31 + 11) * 75),
        ty: (seeded(i * 37 + 13) - 0.5) * 90,
        tz: TUNNEL_START_Z + i * TUNNEL_STEP_Z,
      };
    });

    // Load portrait + real project cover images
    const loadImg = (src: string) =>
      new Promise<HTMLImageElement | null>((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
      });

    let tiles: MosaicTile[] = [];
    let sprites: HTMLCanvasElement[] = [];
    const workCovers: (HTMLImageElement | HTMLCanvasElement)[] = works.map((w) =>
      createEditorialCover(w)
    );

    const buildFallbackPortraitTiles = (spriteCount: number): MosaicTile[] => {
      const list: MosaicTile[] = [];
      const cols = 42;
      const rows = 48;
      let idx = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const nx = c / (cols - 1);
          const ny = r / (rows - 1);
          const headD = Math.hypot((nx - 0.5) / 0.22, (ny - 0.36) / 0.26);
          const torsoD = Math.hypot((nx - 0.5) / 0.44, (ny - 0.84) / 0.26);
          const bust = Math.min(headD, torsoD);
          if (bust > 1.02) continue;

          const edgeFade = clamp((1.02 - bust) / 0.16, 0, 1);
          const chiaroscuro = clamp(0.18 + Math.pow(clamp((nx - 0.24) / 0.52, 0, 1), 1.35) * 0.85, 0.14, 1);
          const angle = seeded(idx * 7 + 5) * Math.PI * 2;
          const radius = 170 + seeded(idx * 11 + 9) * 620;

          list.push({
            hx: (nx - 0.5) * 2,
            hy: (ny - 0.5) * 2,
            hz: (1 - bust) * 40,
            hSize: 0.72 + chiaroscuro * 0.45,
            hAlpha: edgeFade * chiaroscuro,
            tx: Math.cos(angle) * radius,
            ty: Math.sin(angle) * radius * 0.72,
            tz: 220 + seeded(idx * 17 + 19) * (maxTunnelZ + 900),
            tSize: 28 + seeded(idx * 29 + 3) * 44,
            spriteIdx: idx % Math.max(1, spriteCount),
          });
          idx++;
        }
      }
      return list;
    };

    const samplePortraitIntoTiles = (
      portrait: HTMLImageElement,
      spriteCount: number
    ): MosaicTile[] => {
      const cols = 46;
      const rows = 52;
      const off = document.createElement('canvas');
      off.width = cols;
      off.height = rows;
      const octx = off.getContext('2d');
      if (!octx) return buildFallbackPortraitTiles(spriteCount);

      // Center-crop portrait around Rafi's face & shoulders
      const sw = portrait.naturalWidth;
      const sh = portrait.naturalHeight;
      const cropH = sh * 0.86;
      const cropW = cropH * (cols / rows);
      const sx = Math.max(0, (sw - cropW) / 2);
      const sy = sh * 0.08;
      octx.drawImage(portrait, sx, sy, Math.min(cropW, sw), Math.min(cropH, sh), 0, 0, cols, rows);

      const data = octx.getImageData(0, 0, cols, rows).data;
      const list: MosaicTile[] = [];
      let idx = 0;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const nx = c / (cols - 1);
          const ny = r / (rows - 1);

          // Sculpt clean studio bust silhouette so the bright classroom wall fades into dark void
          const headD = Math.hypot((nx - 0.5) / 0.23, (ny - 0.39) / 0.27);
          const neckD = Math.hypot((nx - 0.5) / 0.13, (ny - 0.65) / 0.14);
          const shoulderD = Math.hypot((nx - 0.5) / 0.45, (ny - 0.87) / 0.24);
          const bust = Math.min(headD, neckD, shoulderD);
          if (bust > 1.03) continue;

          const pIdx = (r * cols + c) * 4;
          const lum = (0.299 * data[pIdx] + 0.587 * data[pIdx + 1] + 0.114 * data[pIdx + 2]) / 255;

          const edgeFade = clamp((1.03 - bust) / 0.16, 0, 1);
          // Chiaroscuro directional studio light: right half vibrant, left half moody shadow + faint rim
          const rightLight = Math.pow(clamp((nx - 0.28) / 0.46, 0, 1), 1.45);
          const leftRim = nx < 0.34 && bust > 0.78 ? 0.32 : 0;
          const tone = clamp(0.14 + rightLight * 0.84 + leftRim, 0.12, 1);
          const detailWeight = clamp(0.45 + (1 - Math.abs(lum - 0.55)) * 0.75, 0.35, 1.1);

          // Spread into dramatic 3D cloud tunnel around the flight corridor (leaving center lane readable)
          const angle = seeded(idx * 13 + 5) * Math.PI * 2;
          const ringRadius = 190 + seeded(idx * 19 + 11) * 760;

          list.push({
            hx: (nx - 0.5) * 2,
            hy: (ny - 0.5) * 2,
            hz: (1 - bust) * 44 + (lum - 0.5) * 18,
            hSize: clamp(0.55 + tone * 0.55, 0.45, 1.08),
            hAlpha: clamp(edgeFade * tone * detailWeight, 0.08, 0.98),
            tx: Math.cos(angle) * ringRadius,
            ty: Math.sin(angle) * ringRadius * 0.68,
            tz: 260 + seeded(idx * 23 + 17) * (maxTunnelZ + 950),
            tSize: 28 + seeded(idx * 31 + 3) * 46,
            spriteIdx: Math.floor(seeded(idx * 41 + 7) * Math.max(1, spriteCount)),
          });
          idx++;
        }
      }
      return list;
    };

    // Immediately boot with procedural sprites so frame 0 renders instantly
    sprites = createSpriteAtlas([]);
    tiles = buildFallbackPortraitTiles(sprites.length);

    void (async () => {
      const uniqueUrls = Array.from(
        new Set([
          '/assets/images/hero-dev.jpg',
          ...works.map((w) => w.image).filter((s): s is string => Boolean(s)),
        ])
      );
      const results = await Promise.all(uniqueUrls.map((u) => loadImg(u)));
      if (disposed) return;

      const imgMap = new Map<string, HTMLImageElement>();
      uniqueUrls.forEach((u, i) => {
        if (results[i]) imgMap.set(u, results[i]!);
      });

      works.forEach((w, i) => {
        if (w.image && imgMap.has(w.image)) {
          workCovers[i] = imgMap.get(w.image)!;
        }
      });

      sprites = createSpriteAtlas(Array.from(imgMap.values()));
      const portraitImg = imgMap.get('/assets/images/hero-dev.jpg');
      if (portraitImg) {
        tiles = samplePortraitIntoTiles(portraitImg, sprites.length);
      } else {
        tiles = buildFallbackPortraitTiles(sprites.length);
      }
    })();

    let curP = 0;
    let mouseX = 0;
    let mouseY = 0;
    let curMX = 0;
    let curMY = 0;

    const onPointerMove = (e: PointerEvent) => {
      mouseX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      mouseY = (e.clientY / Math.max(1, height) - 0.5) * 2;

      // Live pointer hit-test against projected foreground work cards
      let found: number | null = null;
      const boxes = hitBoxesRef.current;
      for (let i = boxes.length - 1; i >= 0; i--) {
        const b = boxes[i];
        if (e.clientX >= b.x && e.clientX <= b.x + b.w && e.clientY >= b.y && e.clientY <= b.y + b.h) {
          found = b.workIndex;
          break;
        }
      }
      hoveredWorkRef.current = found;
      canvas.style.cursor = found !== null ? 'pointer' : 'default';
    };

    const onCanvasClick = (e: MouseEvent) => {
      const boxes = hitBoxesRef.current;
      for (let i = boxes.length - 1; i >= 0; i--) {
        const b = boxes[i];
        if (e.clientX >= b.x && e.clientX <= b.x + b.w && e.clientY >= b.y && e.clientY <= b.y + b.h) {
          setSelectedWork(works[b.workIndex]);
          return;
        }
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.addEventListener('click', onCanvasClick);

    const drawFrame = (now: number) => {
      rafId = requestAnimationFrame(drawFrame);

      const rect = runway.getBoundingClientRect();
      const maxScroll = Math.max(1, runway.offsetHeight - window.innerHeight);
      const targetP = clamp(-rect.top / maxScroll, 0, 1);
      curP += (targetP - curP) * 0.1;
      const p = Math.abs(targetP - curP) < 0.0004 ? targetP : curP;
      scrollPRef.current = p;

      curMX += (mouseX - curMX) * 0.06;
      curMY += (mouseY - curMY) * 0.06;

      // Morph 0 -> 1 explodes the portrait into the 3D tunnel (p: 0 -> 0.14)
      const morph = easeInOutCubic(clamp(p / 0.14, 0, 1));
      // Flight progress across all featured works (p: 0.14 -> 1.0)
      const flight = clamp((p - 0.14) / 0.86, 0, 1);
      const camZ = morph * 260 + flight * (maxTunnelZ - 420);

      const tunnelActive = p > 0.06;
      setInTunnel((prev) => (prev === tunnelActive ? prev : tunnelActive));

      // Compute nearest featured work ahead of camera for HUD readout
      let bestIdx = 0;
      let bestDist = Infinity;
      for (let i = 0; i < featuredCards.length; i++) {
        const dz = featuredCards[i].tz - camZ;
        const dist = Math.abs(dz - 310);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }
      if (bestIdx !== activeWorkRef.current) {
        activeWorkRef.current = bestIdx;
        setActiveIdx(bestIdx);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#050507';
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      // Subtle atmospheric depth vignette
      const bgGlow = ctx.createRadialGradient(cx, cy * 0.92, 40, cx, cy, Math.max(width, height) * 0.65);
      bgGlow.addColorStop(0, 'rgba(30, 34, 48, 0.22)');
      bgGlow.addColorStop(1, 'rgba(5, 5, 7, 0)');
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, width, height);

      // Ambient drifting micro-stars
      const timeSec = now * 0.001;
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const sx = cx + s.x * width * 0.52 - curMX * 12;
        const sy = cy + s.y * height * 0.52 - curMY * 10;
        const alpha = s.a * (0.65 + 0.35 * Math.sin(timeSec * 1.4 + s.twinkle));
        ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(3)})`;
        ctx.fillRect(sx, sy, s.r, s.r);
      }

      const portraitW = Math.min(width * 0.54, height * 0.62);
      const portraitH = portraitW * 1.14;
      const baseCell = portraitW / 44;

      // 1. Render portrait mosaic -> ambient 3D cloud tiles
      const drawQueue: {
        x: number;
        y: number;
        w: number;
        h: number;
        z: number;
        alpha: number;
        spriteIdx: number;
      }[] = [];

      for (let i = 0; i < tiles.length; i++) {
        const t = tiles[i];
        // Interpolate from portrait plane (z ~ 500) into deep 3D tunnel
        const wx =
          t.hx * (portraitW * 0.5) * (1 - morph) +
          t.tx * morph -
          curMX * (18 + morph * 55);
        const wy =
          (t.hy * (portraitH * 0.5) - height * 0.03) * (1 - morph) +
          t.ty * morph -
          curMY * (14 + morph * 40);
        const wz = (540 + t.hz) * (1 - morph) + (t.tz - camZ) * morph;

        if (wz < 40 || wz > 2400) continue;

        const scale = FOCAL_LENGTH / wz;
        const sx = cx + wx * scale;
        const sy = cy + wy * scale;
        const sizeWorld = baseCell * t.hSize * (1 - morph) + t.tSize * morph;
        const sw = sizeWorld * scale;
        const sh = sw * (1 - morph * 0.18);

        if (sx + sw < -40 || sx - sw > width + 40 || sy + sh < -40 || sy - sh > height + 40) {
          continue;
        }

        const tunnelFade =
          morph > 0.05
            ? clamp((wz - 50) / 220, 0, 1) * clamp((2200 - wz) / 900, 0, 1) * 0.85
            : 1;
        const alpha = t.hAlpha * (1 - morph) + tunnelFade * morph;
        if (alpha < 0.03) continue;

        drawQueue.push({
          x: sx - sw / 2,
          y: sy - sh / 2,
          w: sw,
          h: sh,
          z: wz,
          alpha,
          spriteIdx: t.spriteIdx,
        });
      }

      if (morph > 0.02) {
        drawQueue.sort((a, b) => b.z - a.z);
      }

      for (let i = 0; i < drawQueue.length; i++) {
        const d = drawQueue[i];
        const sprite = sprites[d.spriteIdx % sprites.length];
        if (!sprite) continue;
        ctx.globalAlpha = d.alpha;
        ctx.drawImage(sprite, d.x, d.y, d.w, d.h);
      }
      ctx.globalAlpha = 1;

      // 2. Render featured interactive project cards gliding forward along the 3D corridor
      const nextHitBoxes: ScreenHitBox[] = [];
      if (morph > 0.08) {
        const cardDraws: {
          workIndex: number;
          x: number;
          y: number;
          w: number;
          h: number;
          z: number;
          alpha: number;
          isFocal: boolean;
        }[] = [];

        const baseCardW = width < 640 ? 270 : 390;
        const baseCardH = baseCardW * 0.64;

        for (let i = 0; i < featuredCards.length; i++) {
          const fc = featuredCards[i];
          const wz = fc.tz - camZ;
          if (wz < 75 || wz > 2100) continue;

          // Pull card gracefully toward horizontal center as it approaches the focal plane
          const centerPull = easeOutCubic(clamp(1 - Math.abs(wz - 320) / 580, 0, 1));
          const wx = fc.tx * (1 - centerPull * 0.72) - curMX * 38;
          const wy = fc.ty * (1 - centerPull * 0.72) - curMY * 26;

          const scale = FOCAL_LENGTH / wz;
          const sw = baseCardW * scale;
          const sh = baseCardH * scale;
          const sx = cx + wx * scale - sw / 2;
          const sy = cy + wy * scale - sh / 2;

          const nearFade = clamp((wz - 85) / 140, 0, 1);
          const farFade = clamp((2000 - wz) / 720, 0, 1);
          const alpha = nearFade * farFade * clamp((morph - 0.08) / 0.35, 0, 1);
          if (alpha < 0.03) continue;

          cardDraws.push({
            workIndex: fc.workIndex,
            x: sx,
            y: sy,
            w: sw,
            h: sh,
            z: wz,
            alpha,
            isFocal: i === bestIdx && wz > 170 && wz < 680,
          });
        }

        cardDraws.sort((a, b) => b.z - a.z);

        for (let i = 0; i < cardDraws.length; i++) {
          const cd = cardDraws[i];
          const cover = workCovers[cd.workIndex];
          const isHovered = hoveredWorkRef.current === cd.workIndex;
          const radius = clamp(cd.w * 0.036, 4, 16);

          ctx.save();
          ctx.globalAlpha = cd.alpha;
          drawRoundedRect(ctx, cd.x, cd.y, cd.w, cd.h, radius);
          ctx.clip();

          // Cover aspect-fill
          const cw = cover instanceof HTMLImageElement ? cover.naturalWidth : cover.width;
          const ch = cover instanceof HTMLImageElement ? cover.naturalHeight : cover.height;
          if (cw > 0 && ch > 0) {
            const imgAspect = cw / ch;
            const boxAspect = cd.w / cd.h;
            let drawW = cd.w;
            let drawH = cd.h;
            let dx = cd.x;
            let dy = cd.y;
            if (imgAspect > boxAspect) {
              drawW = cd.h * imgAspect;
              dx = cd.x - (drawW - cd.w) / 2;
            } else {
              drawH = cd.w / imgAspect;
              dy = cd.y - (drawH - cd.h) / 2;
            }
            ctx.drawImage(cover, dx, dy, drawW, drawH);
          }
          ctx.restore();

          // Hairline rim highlight matching glossy spatial card finish
          ctx.save();
          ctx.globalAlpha = cd.alpha;
          drawRoundedRect(ctx, cd.x, cd.y, cd.w, cd.h, radius);
          ctx.strokeStyle = isHovered
            ? 'rgba(255,255,255,0.75)'
            : cd.isFocal
            ? 'rgba(255,255,255,0.28)'
            : 'rgba(255,255,255,0.12)';
          ctx.lineWidth = isHovered ? 1.8 : 1;
          ctx.stroke();
          ctx.restore();

          if (cd.z > 130 && cd.z < 920 && cd.alpha > 0.35) {
            nextHitBoxes.push({
              workIndex: cd.workIndex,
              x: cd.x,
              y: cd.y,
              w: cd.w,
              h: cd.h,
              depth: cd.z,
            });
          }
        }
      }
      hitBoxesRef.current = nextHitBoxes;
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('click', onCanvasClick);
    };
  }, [works, totalWorks]);

  const activeWork = works[activeIdx] ?? works[0];

  return (
    <div className="bg-[#050507] text-white selection:bg-white selection:text-black">
      {/* Scroll Runway driving the 3D spatial portrait-to-tunnel camera */}
      <div ref={runwayRef} className="relative h-[780vh] w-full">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Full-Bleed 3D Spatial Canvas */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 block h-full w-full"
            aria-label="3D spatial portrait mosaic and project tunnel"
          />

          {/* Self-Drawing Liquid-Ink Signature swept over hero portrait */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
              inTunnel ? 'opacity-0' : 'opacity-90'
            }`}
          >
            <svg
              viewBox="0 0 1200 520"
              className="w-[88vw] max-w-[980px] h-auto overflow-visible"
              fill="none"
            >
              <defs>
                <filter id="inkGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              {/* Expressive sweeping hand-drawn signature path */}
              <path
                d="M 188 470 C 204 355 218 220 228 96 M 118 338 C 292 272 528 214 785 182 C 635 245 452 330 434 388 C 420 430 518 340 595 276 C 642 238 666 368 728 362 C 792 356 842 238 892 222 C 948 204 975 138 1032 152"
                stroke="rgba(255,255,255,0.72)"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#inkGlow)"
                style={{
                  strokeDasharray: 2600,
                  strokeDashoffset: signatureDrawn ? 0 : 2600,
                  transition: 'stroke-dashoffset 2.6s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
              <circle
                cx="1032"
                cy="152"
                r="3.2"
                fill="#ffffff"
                filter="url(#inkGlow)"
                style={{
                  opacity: signatureDrawn ? 0.9 : 0,
                  transition: 'opacity 0.5s ease 2.2s',
                }}
              />
            </svg>
          </div>

          {/* 4-Column Minimal Floating Top Metadata Header (Vadim Carazan Architecture) */}
          <header className="pointer-events-none fixed top-0 left-0 right-0 z-30 px-5 sm:px-8 pt-5 sm:pt-7">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-start text-[11px] sm:text-xs leading-snug">
              {/* Col 1: Monogram Mark */}
              <div className="pointer-events-auto flex items-center gap-2.5">
                <Link
                  href="/"
                  title="Kembali ke portofolio utama"
                  className="inline-flex items-center gap-2 group"
                >
                  <img
                    src="/assets/images/tree-logo.png"
                    alt=""
                    aria-hidden="true"
                    className="w-5 h-5 object-contain invert opacity-90 group-hover:opacity-100 transition-opacity"
                  />
                  <span className="font-sans font-bold tracking-tighter text-base sm:text-lg text-white">
                    AR.
                  </span>
                </Link>
              </div>

              {/* Col 2: Currently */}
              <div className="hidden md:block pointer-events-auto">
                <span className="block text-neutral-500">Currently:</span>
                <a
                  href="https://github.com/AdhaRafi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-200 hover:text-white underline underline-offset-4 decoration-white/30 transition-colors"
                >
                  Fullstack &amp; PPLG, SMK Telkom
                </a>
              </div>

              {/* Col 3: Based in + Live Local Time */}
              <div className="hidden md:block">
                <span className="block text-neutral-500">Based in:</span>
                <span className="text-neutral-200 font-mono text-[11px]">
                  Purwokerto, Indonesia ({localTime})
                </span>
              </div>

              {/* Col 4: Minimal Navigation */}
              <div className="pointer-events-auto text-right">
                <span className="block text-neutral-500">Navigation:</span>
                <nav className="inline-flex items-center gap-2.5 text-neutral-200">
                  <button
                    type="button"
                    onClick={scrollToTunnel}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Work,
                  </button>
                  <button
                    type="button"
                    onClick={() => setAboutOpen(true)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    About,
                  </button>
                  <Link href="/" className="hover:text-white underline underline-offset-4 decoration-white/30 transition-colors">
                    Main Site
                  </Link>
                </nav>
              </div>
            </div>
          </header>

          {/* HERO OVERLAY HUD (dissolves cleanly as portrait explodes into 3D space) */}
          <div
            className={`absolute inset-x-0 bottom-0 z-20 px-5 sm:px-8 pb-3 sm:pb-4 transition-all duration-500 ${
              inTunnel
                ? 'opacity-0 translate-y-4 pointer-events-none'
                : 'opacity-100 translate-y-0 pointer-events-auto'
            }`}
          >
            {/* Mid-bottom row: Concise Bio (left) + Outlined CTA Pill (right) */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-2 sm:mb-3">
              <p className="max-w-xs sm:max-w-sm text-[11.5px] sm:text-[13px] leading-relaxed text-neutral-300/85">
                Fullstack web developer, UI/UX enthusiast &amp; esports strategist at{' '}
                <span className="text-white">SMK Telkom Purwokerto</span>. Crafting modern web apps,
                design systems, and interactive interfaces. Scroll to fly through the work.
              </p>

              <button
                type="button"
                onClick={scrollToTunnel}
                className="self-start sm:self-auto inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs text-neutral-100 bg-white/[0.04] hover:bg-white/[0.11] border border-white/25 backdrop-blur-md transition-all cursor-pointer"
              >
                <span>Explore the work</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Oversized Edge-to-Edge Italic Serif Display Wordmark */}
            <h1 className="font-editorial italic font-normal text-white text-center whitespace-nowrap select-none leading-[0.84] tracking-[-0.03em] text-[clamp(3.1rem,11.6vw,10.8rem)]">
              Adha Rafi Nurfaiz
            </h1>
          </div>

          {/* TUNNEL SCROLL HUD (fades in while flying through the 3D works) */}
          <div
            className={`absolute inset-x-0 bottom-0 z-20 px-5 sm:px-8 pb-6 sm:pb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 transition-all duration-500 ${
              inTunnel
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 translate-y-4 pointer-events-none'
            }`}
          >
            {/* Bottom-Left: 3-Digit Italic Serif Index + Title + Scope */}
            <button
              type="button"
              onClick={() => setSelectedWork(activeWork)}
              className="group text-left flex items-baseline gap-3.5 sm:gap-5 max-w-xl cursor-pointer"
            >
              <span className="font-editorial italic text-4xl sm:text-6xl leading-none text-white/95 shrink-0">
                {activeWork.indexLabel}
              </span>
              <span className="min-w-0">
                <span className="block font-editorial italic text-xl sm:text-3xl leading-tight text-white group-hover:underline underline-offset-4 decoration-white/40 truncate">
                  {activeWork.title}
                </span>
                <span className="mt-0.5 flex items-center gap-1.5 text-[11px] sm:text-xs text-neutral-400">
                  <span className="truncate">{activeWork.scope}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-white/70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </span>
            </button>

            {/* Bottom-Right: Work Counter + Crisp White "Back to home" Pill */}
            <div className="flex items-center gap-3.5 self-end">
              <span className="text-xs font-mono text-neutral-400 tabular-nums">
                {activeIdx + 1} of {totalWorks} works
              </span>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium bg-white text-neutral-950 hover:bg-neutral-200 transition-colors shadow-lg cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Back to home</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Frosted Glass Case-Study Card Modal (opens on clicking any 3D piece or bottom-left HUD) */}
      {selectedWork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedWork.title}
          onClick={() => setSelectedWork(null)}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-2xl overflow-hidden bg-[#101016]/85 backdrop-blur-2xl border border-white/15 shadow-[0_30px_80px_rgba(0,0,0,0.75)]"
          >
            <button
              type="button"
              onClick={() => setSelectedWork(null)}
              aria-label="Tutup detail project"
              className="absolute top-3.5 right-3.5 z-10 p-2 rounded-full bg-black/60 text-white/80 hover:text-white border border-white/15 backdrop-blur-md transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative aspect-video w-full bg-neutral-950 overflow-hidden border-b border-white/10">
              {selectedWork.image ? (
                <img
                  src={selectedWork.image}
                  alt={selectedWork.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div
                  className="w-full h-full flex flex-col justify-end p-6"
                  style={{
                    background: `linear-gradient(135deg, ${selectedWork.accent[1]} 0%, #09090d 100%)`,
                  }}
                >
                  <span className="font-mono text-xs text-white/60">
                    NO. {selectedWork.indexLabel} · {selectedWork.year}
                  </span>
                  <p className="font-editorial italic text-3xl text-white mt-1">
                    {selectedWork.title}
                  </p>
                </div>
              )}
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-mono text-neutral-400 mb-1">
                  <span>{selectedWork.indexLabel}</span>
                  <span>/</span>
                  <span>{selectedWork.year}</span>
                  <span>·</span>
                  <span className="truncate">{selectedWork.scope}</span>
                </div>
                <h2 className="font-editorial italic text-2xl sm:text-3xl text-white">
                  {selectedWork.title}
                </h2>
              </div>

              <p className="text-sm text-neutral-300 leading-relaxed">{selectedWork.desc}</p>

              <div className="flex flex-wrap gap-1.5">
                {selectedWork.tags.slice(0, 6).map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-white/[0.06] text-neutral-300 border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-white/10">
                <a
                  href={selectedWork.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-white text-neutral-950 hover:bg-neutral-200 transition-colors"
                >
                  <span>{selectedWork.ctaLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedWork(null)}
                  className="text-xs font-mono text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Minimal Glass About & Contact Drawer */}
      {aboutOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="About Adha Rafi Nurfaiz"
          onClick={() => setAboutOpen(false)}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl p-6 bg-[#101016]/90 backdrop-blur-2xl border border-white/15 shadow-2xl space-y-4"
          >
            <button
              type="button"
              onClick={() => setAboutOpen(false)}
              aria-label="Tutup About"
              className="absolute top-4 right-4 p-1.5 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
              About &amp; Contact
            </span>
            <h2 className="font-editorial italic text-3xl text-white">Adha Rafi Nurfaiz</h2>
            <p className="text-sm text-neutral-300 leading-relaxed">
              Siswa jurusan <strong>PPLG</strong> di <strong>SMK Telkom Purwokerto</strong> yang
              fokus pada fullstack web development, UI/UX design di Figma, dan kepemimpinan tim
              esports Free Fire (Juara 1 POCO Extreme League S3).
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href="https://github.com/AdhaRafi"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full text-xs bg-white text-neutral-950 font-medium hover:bg-neutral-200 transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.instagram.com/rafiiwow_"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full text-xs border border-white/20 text-white hover:bg-white/10 transition-colors"
              >
                Instagram ↗
              </a>
              <Link
                href="/"
                className="px-4 py-2 rounded-full text-xs border border-white/20 text-neutral-300 hover:text-white hover:bg-white/10 transition-colors"
              >
                Portofolio Utama →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
