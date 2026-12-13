'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

export default function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    // 1. Silky inertial smooth scrolling via Lenis
    const lenis = new Lenis({
      lerp: 0.085,
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    document.documentElement.classList.add('lenis-active');

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Smooth Lenis anchor scrolling for in-page links (#about, #portfolio, #contact, etc.)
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

    // 2. Single IntersectionObserver for GPU-only scroll reveals (opacity + translate3d)
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    document.documentElement.classList.add('reveal-ready');

    // Reveal items already inside or above the viewport immediately without hiding them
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
      cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('click', onDocumentClick);
      window.removeEventListener('smooth-scroll-top', onScrollTop);
      document.documentElement.classList.remove('lenis-active', 'reveal-ready');
      lenis.destroy();
    };
  }, []);

  return null;
}
