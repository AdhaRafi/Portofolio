'use client';

import { useEffect, useState } from 'react';

export default function BottomGlassVeil() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;
    let maxScroll = 0;

    const measure = () => {
      const vh = window.innerHeight || 900;
      maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
    };

    const updateVisibility = () => {
      rafId = 0;
      const y = window.scrollY;
      const remaining = Math.max(0, maxScroll - y);

      // Show progressive bottom glass blur while scrolling across content;
      // keep Hero bottom metadata (y ≈ 0) and the bottom halftone wordmark crisp
      const shouldShow = y > 120 && remaining > 110;
      setVisible((prev) => (prev === shouldShow ? prev : shouldShow));
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(updateVisibility);
    };

    const onResize = () => {
      measure();
      schedule();
    };

    measure();
    updateVisibility();

    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`bottom-glass-veil pointer-events-none fixed right-0 bottom-0 left-0 z-30 h-[68px] sm:h-[78px] transition-opacity duration-300 ease-[var(--ease-out)] ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="bottom-glass-layer bottom-glass-blur" />
      <div className="bottom-glass-tint" />
    </div>
  );
}
