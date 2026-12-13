'use client';

import { useEffect, useState } from 'react';

export default function BottomGlassVeil() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateVisibility = () => {
      rafId = 0;
      const y = window.scrollY;
      const vh = window.innerHeight || 900;
      const remaining = Math.max(0, document.documentElement.scrollHeight - vh - y);

      // Show progressive bottom glass blur while scrolling across content;
      // keep Hero bottom metadata (y ≈ 0) and the bottom halftone wordmark crisp
      const shouldShow = y > 120 && remaining > 110;
      setVisible((prev) => (prev === shouldShow ? prev : shouldShow));
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(updateVisibility);
    };

    updateVisibility();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`bottom-glass-veil pointer-events-none fixed right-0 bottom-0 left-0 z-30 h-[76px] sm:h-[88px] transition-opacity duration-300 ease-[var(--ease-out)] ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="bottom-glass-layer bottom-glass-l1" />
      <div className="bottom-glass-layer bottom-glass-l2" />
      <div className="bottom-glass-layer bottom-glass-l3" />
      <div className="bottom-glass-layer bottom-glass-l4" />
      <div className="bottom-glass-layer bottom-glass-l5" />
      <div className="bottom-glass-tint" />
    </div>
  );
}
