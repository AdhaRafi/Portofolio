'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import MacOSDock, { type DockApp } from '@/components/ui/mac-os-dock';
import { useLang } from '@/lib/i18n';

const SECTION_IDS = [
  'about',
  'skills',
  'portfolio',
  'experience',
  'services',
  'achievements',
  'testimonials',
  'contact',
] as const;

// Map scrolled sections to their closest macOS Dock navigation app
function mapSectionToDockId(sectionId: string): string {
  if (sectionId === 'achievements' || sectionId === 'testimonials') {
    return 'services';
  }
  return sectionId;
}

export default function Navbar() {
  const { lang, toggleLang, t } = useLang();
  const [visible, setVisible] = useState(false);
  const [activeDockId, setActiveDockId] = useState<string>('about');
  const [isDark, setIsDark] = useState(true);

  // Sync theme state with documentElement (mirrors Hero ThemeToggle)
  useEffect(() => {
    const readDark = () => {
      const root = document.documentElement;
      return root.classList.contains('dark') || root.getAttribute('data-theme') === 'dark';
    };

    setIsDark(readDark());

    const observer = new MutationObserver(() => {
      setIsDark(readDark());
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'class'],
    });
    return () => observer.disconnect();
  }, []);

  // Zero-rerender scroll tracking with cached section offsets (updates state only on section change)
  useEffect(() => {
    let rafId = 0;
    let visibleRef = false;
    let activeRef = 'about';
    let revealThreshold = 260;
    let sectionOffsets: Array<{ id: string; top: number }> = [];

    const measureLayout = () => {
      const aboutEl = document.getElementById('about');
      revealThreshold = aboutEl
        ? Math.max(160, Math.min(340, aboutEl.offsetTop - 220))
        : window.innerHeight * 0.4;

      sectionOffsets = [];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          sectionOffsets.push({
            id,
            top: el.getBoundingClientRect().top + window.scrollY,
          });
        }
      }
    };

    const updateOnScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      const shouldShow = y >= revealThreshold;

      if (shouldShow !== visibleRef) {
        visibleRef = shouldShow;
        setVisible(shouldShow);
      }

      if (!shouldShow) return;

      const probeDocY = y + window.innerHeight * 0.36;
      let current = 'about';
      for (let i = 0; i < sectionOffsets.length; i++) {
        if (sectionOffsets[i].top <= probeDocY) {
          current = sectionOffsets[i].id;
        }
      }

      const mapped = mapSectionToDockId(current);
      if (mapped !== activeRef) {
        activeRef = mapped;
        setActiveDockId(mapped);
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(updateOnScroll);
    };

    const onResize = () => {
      measureLayout();
      schedule();
    };

    measureLayout();
    updateOnScroll();

    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('hashchange', schedule);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('hashchange', schedule);
    };
  }, []);

  const dockApps: DockApp[] = useMemo(
    () => [
      { id: 'home', name: t('Beranda', 'Home'), icon: '/assets/dock/finder.svg' },
      { id: 'about', name: t('Tentang', 'About'), icon: '/assets/dock/contacts.svg' },
      { id: 'skills', name: t('Keahlian', 'Skills'), icon: '/assets/dock/terminal.svg' },
      { id: 'portfolio', name: t('Proyek', 'Projects'), icon: '/assets/dock/safari.svg' },
      { id: 'experience', name: t('Perjalanan', 'Journey'), icon: '/assets/dock/calendar.svg' },
      { id: 'services', name: t('Layanan', 'Services'), icon: '/assets/dock/settings.svg' },
      { id: 'contact', name: t('Kontak', 'Contact'), icon: '/assets/dock/mail.svg' },
      {
        id: 'lang',
        name: lang === 'en' ? 'ID — Bahasa Indonesia' : 'EN — Switch to English',
        icon: '/assets/dock/translate.svg',
        badge: lang === 'en' ? 'ID' : 'EN',
      },
      {
        id: 'theme',
        name: isDark ? t('Mode Terang', 'Light Mode') : t('Mode Gelap', 'Dark Mode'),
        icon: isDark ? '/assets/dock/theme-light.svg' : '/assets/dock/theme-dark.svg',
      },
    ],
    [isDark, lang, t]
  );

  const handleDockClick = useCallback(
    (appId: string) => {
      if (appId === 'lang') {
        toggleLang();
        return;
      }

      if (appId === 'theme') {
        const next = isDark ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        document.documentElement.classList.toggle('dark', next === 'dark');
        try {
          localStorage.setItem('theme', next);
        } catch {
          // Ignore storage write errors
        }
        setIsDark(next === 'dark');
        return;
      }

      if (appId === 'home') {
        if (document.documentElement.classList.contains('lenis-active')) {
          window.dispatchEvent(new Event('smooth-scroll-top'));
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        if (window.location.hash !== '#home') {
          window.history.pushState(null, '', '#home');
        }
        return;
      }

      const targetEl = document.getElementById(appId);
      if (!targetEl) return;

      const offset = appId === 'experience' ? 0 : -24;
      const targetTop = Math.max(0, Math.round(targetEl.getBoundingClientRect().top + window.scrollY + offset));

      if (document.documentElement.classList.contains('lenis-active')) {
        window.dispatchEvent(new CustomEvent('smooth-scroll-to', { detail: { top: targetTop } }));
      } else {
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
      if (window.location.hash !== `#${appId}`) {
        window.history.pushState(null, '', `#${appId}`);
      }
    },
    [isDark, toggleLang]
  );

  return (
    <header
      aria-hidden={!visible}
      inert={!visible}
      className={`fixed right-0 bottom-3 sm:bottom-4 left-0 z-40 flex justify-center px-2.5 pointer-events-none transition-[transform,opacity] duration-300 ease-[var(--ease-out)] ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      <nav
        aria-label={t('Navigasi utama macOS Dock', 'Main macOS Dock navigation')}
        className={visible ? 'pointer-events-auto' : 'pointer-events-none'}
      >
        <MacOSDock
          apps={dockApps}
          onAppClick={handleDockClick}
          openApps={[activeDockId]}
          dividerAfterIndex={6}
          tabIndex={visible ? 0 : -1}
        />
      </nav>
    </header>
  );
}
