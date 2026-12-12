'use client';

import { useEffect, useState } from 'react';

// High-frequency silver-halide film grain tile (SVG fractalNoise, zero JS loop)
const FILM_GRAIN_URI =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E\")";

// Sparse analog celluloid dust specks & tiny hairs tile
const FILM_DUST_URI =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 320 320' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='white'%3E%3Ccircle cx='42' cy='68' r='1.1' opacity='0.75'/%3E%3Ccircle cx='238' cy='124' r='0.9' opacity='0.6'/%3E%3Ccircle cx='154' cy='268' r='1.3' opacity='0.7'/%3E%3Cpath d='M282 44c3 4 2 9-1 13' stroke='white' stroke-width='0.75' fill='none' opacity='0.55'/%3E%3Cpath d='M88 206c-2 5 1 8 4 11' stroke='white' stroke-width='0.7' fill='none' opacity='0.5'/%3E%3Ccircle cx='295' cy='245' r='0.8' opacity='0.65'/%3E%3C/g%3E%3C/svg%3E\")";

export default function CrtOverlay() {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('crt');
    const initial = saved !== 'off';
    document.documentElement.setAttribute('data-crt', initial ? 'on' : 'off');
    setEnabled(initial);

    const obs = new MutationObserver(() => {
      setEnabled(document.documentElement.getAttribute('data-crt') !== 'off');
    });
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-crt'],
    });
    return () => obs.disconnect();
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* 1. Root-level Silver-Halide B&W Monochrome + Crushed Contrast (no overflow-hidden ancestor so Blink samples root backdrop) */}
      <div
        aria-hidden="true"
        className="crt-bw-backdrop fixed inset-0 z-[99998] pointer-events-none select-none bg-black/[0.003]"
      />

      {/* 2. Film Grain, Projector Flicker, Celluloid Dust/Scratches & Cathode Vignette */}
      <div
        aria-hidden="true"
        className="crt-overlay fixed inset-0 z-[99999] pointer-events-none select-none overflow-hidden"
      >
        {/* Subtle Analog Projector Exposure Flicker + Soft Center Phosphor Halation */}
        <div className="crt-projector-flicker absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(255,255,255,0.065)_0%,transparent_60%)] mix-blend-screen" />

        {/* Animated Fine Silver-Halide Film Grain */}
        <div
          style={{ backgroundImage: FILM_GRAIN_URI, backgroundSize: '180px 180px' }}
          className="crt-grain absolute -inset-[100%] opacity-[0.065] dark:opacity-[0.105] mix-blend-overlay"
        />

        {/* Intermittent Celluloid Dust Specks & Vertical Film Hairline Scratches */}
        <div
          style={{ backgroundImage: FILM_DUST_URI, backgroundSize: '360px 360px' }}
          className="crt-dust absolute -inset-[50%] opacity-40 dark:opacity-75 mix-blend-screen"
        />
        <div className="crt-scratch-a absolute top-0 bottom-0 left-[23%] w-px bg-gradient-to-b from-transparent via-white/30 to-transparent opacity-0" />
        <div className="crt-scratch-b absolute top-0 bottom-0 left-[74%] w-px bg-gradient-to-b from-transparent via-white/22 to-transparent opacity-0" />

        {/* Deep Vintage Cathode / Cinema Edge Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,rgba(0,0,0,0.22)_82%,rgba(0,0,0,0.44)_100%)] dark:bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(0,0,0,0.48)_78%,rgba(0,0,0,0.86)_100%)] shadow-[inset_0_0_80px_rgba(0,0,0,0.22)] dark:shadow-[inset_0_0_130px_rgba(0,0,0,0.82)]" />
      </div>
    </>
  );
}
