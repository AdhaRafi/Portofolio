'use client';

import { useEffect } from 'react';

export default function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let cancelled = false;
    let rafId = 0;
    let cleanupLenis: (() => void) | null = null;

    // 1. Load Lenis only on fine-pointer desktop devices (keeps native 120Hz touch scroll & 0 TBT on mobile)
    const isFinePointer = window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches;
    if (isFinePointer) {
      void import('lenis').then(({ default: Lenis }) => {
        if (cancelled) return;
        const lenis = new Lenis({
          lerp: 0.085,
          duration: 1.15,
          smoothWheel: true,
          wheelMultiplier: 0.95,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });

        document.documentElement.classList.add('lenis-active');

        const raf = (time: number) => {
          lenis.raf(time);
          rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);

        const onDocumentClick = (event: MouseEvent) => {
          const target = event.target as HTMLElement | null;
          const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
          if (!anchor) return;
          const href = anchor.getAttribute('href');
          if (!href || href === '#') return;
          const dest = document.getElementById(href.slice(1));
          if (!dest) return;

          event.preventDefault();
          lenis.scrollTo(dest, {
            offset: href === '#home' ? 0 : -88,
            duration: 1.1,
          });
          if (window.location.hash !== href) {
            window.history.pushState(null, '', href);
          }
        };

        const onScrollTop = () => {
          lenis.scrollTo(0, { duration: 1.15 });
        };

        document.addEventListener('click', onDocumentClick);
        window.addEventListener('smooth-scroll-top', onScrollTop);

        cleanupLenis = () => {
          cancelAnimationFrame(rafId);
          document.removeEventListener('click', onDocumentClick);
          window.removeEventListener('smooth-scroll-top', onScrollTop);
          document.documentElement.classList.remove('lenis-active');
          lenis.destroy();
        };
      });
    }

    // 2. Single lightweight IntersectionObserver for GPU-only scroll reveals
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    document.documentElement.classList.add('reveal-ready');

    const vh = window.innerHeight;
    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.94) {
        el.dataset.revealed = 'true';
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.dataset.revealed = 'true';
            observer.unobserve(el);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -6% 0px',
      }
    );

    elements.forEach((el) => {
      if (el.dataset.revealed !== 'true') {
        observer.observe(el);
      }
    });

    return () => {
      cancelled = true;
      cleanupLenis?.();
      observer.disconnect();
      document.documentElement.classList.remove('lenis-active', 'reveal-ready');
    };
  }, []);

  return null;
}
