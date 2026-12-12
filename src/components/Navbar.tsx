'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const NAV_LINKS = [
  { name: 'Tentang', href: '#about', sectionId: 'about' },
  { name: 'Keahlian', href: '#skills', sectionId: 'skills' },
  { name: 'Proyek', href: '#portfolio', sectionId: 'portfolio' },
  { name: 'Perjalanan', href: '#experience', sectionId: 'experience' },
  { name: 'Layanan', href: '#services', sectionId: 'services' },
  { name: 'Pencapaian', href: '#achievements', sectionId: 'achievements' },
  { name: 'Testimoni', href: '#testimonials', sectionId: 'testimonials' },
];

export default function Navbar() {
  const [visible, setVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sectionIds = [...NAV_LINKS.map((l) => l.sectionId), 'contact'];

    const onScroll = () => {
      const aboutEl = document.getElementById('about');
      const revealThreshold = aboutEl
        ? Math.max(180, aboutEl.offsetTop - 180)
        : window.innerHeight * 0.65;
      const shouldShow = window.scrollY >= revealThreshold;
      setVisible(shouldShow);
      if (!shouldShow) {
        setMobileMenuOpen(false);
        setActiveId('');
        return;
      }

      const probeY = window.innerHeight * 0.32;
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= probeY) {
          current = id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('hashchange', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('hashchange', onScroll);
    };
  }, []);

  return (
    <header
      aria-hidden={!visible}
      className={`fixed top-0 right-0 left-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-page)] transition-[transform,opacity] duration-300 ease-[var(--ease-out)] ${
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6 lg:px-8">
        <Link
          href="#home"
          tabIndex={visible ? 0 : -1}
          className="inline-flex shrink-0 items-center gap-2 rounded-[6px] text-[var(--text-primary)] transition-opacity duration-150 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-page)]"
        >
          <img
            src="/assets/images/tree-logo.png"
            alt=""
            aria-hidden="true"
            width={20}
            height={20}
            className="h-5 w-5 object-contain dark:invert"
          />
          <span className="text-[17px] font-semibold leading-none tracking-[-0.02em]">
            RafiKuy
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.sectionId;
            return (
              <Link
                key={link.sectionId}
                href={link.href}
                tabIndex={visible ? 0 : -1}
                onClick={() => setActiveId(link.sectionId)}
                className={`rounded-[8px] px-3 py-2 text-[14px] leading-none transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  isActive
                    ? 'bg-[var(--bg-raised)] font-medium text-[var(--text-primary)]'
                    : 'font-normal text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)]'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="#contact"
            tabIndex={visible ? 0 : -1}
            className="hidden sm:inline-flex h-9 items-center justify-center rounded-[8px] bg-[var(--btn-primary-bg)] px-4 text-[14px] font-medium text-[var(--btn-primary-text)] transition-[background-color,transform] duration-150 ease-[var(--ease-out)] hover:bg-[var(--btn-primary-hover)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-page)]"
          >
            Kontak
          </Link>

          <ThemeToggle tabIndex={visible ? 0 : -1} />

          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex lg:hidden h-9 w-9 cursor-pointer items-center justify-center rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-[background-color,border-color,color] duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && visible && (
        <nav
          aria-label="Navigasi seluler"
          className="lg:hidden border-t border-[var(--border-hairline)] bg-[var(--bg-page)] px-6 py-4"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.sectionId;
              return (
                <Link
                  key={link.sectionId}
                  href={link.href}
                  onClick={() => {
                    setActiveId(link.sectionId);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex h-10 items-center rounded-[8px] px-3 text-[14px] transition-colors duration-150 ${
                    isActive
                      ? 'bg-[var(--bg-raised)] font-medium text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex h-10 items-center justify-center rounded-[8px] bg-[var(--btn-primary-bg)] px-3 text-[14px] font-medium text-[var(--btn-primary-text)]"
            >
              Kontak
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
