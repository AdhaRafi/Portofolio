'use client';

import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { GithubIcon, InstagramIcon } from './SocialIcons';

const NAV_COLUMNS = [
  {
    title: 'Navigasi',
    links: [
      { label: 'Tentang', href: '#about' },
      { label: 'Keahlian', href: '#skills' },
      { label: 'Proyek', href: '#portfolio' },
      { label: 'Perjalanan', href: '#experience' },
    ],
  },
  {
    title: 'Bagian lain',
    links: [
      { label: 'Layanan', href: '#services' },
      { label: 'Pencapaian', href: '#achievements' },
      { label: 'Testimoni', href: '#testimonials' },
      { label: 'Kontak', href: '#contact' },
    ],
  },
] as const;

export default function Footer() {
  const scrollToTop = () => {
    if (document.documentElement.classList.contains('lenis-active')) {
      window.dispatchEvent(new Event('smooth-scroll-top'));
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-deep)]">
      <div data-reveal className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="inline-flex items-center gap-2 text-[var(--text-primary)] rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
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

            <p className="max-w-xs text-[14px] leading-[1.6] text-[var(--text-secondary)]">
              Portofolio Adha Rafi Nurfaiz — pengembangan web fullstack dan perancangan antarmuka
              UI/UX dari Purwokerto.
            </p>

            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://github.com/AdhaRafi"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-muted)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/rafiiwow_"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-muted)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation columns */}
          <div className="md:col-span-7 grid grid-cols-2 gap-8 sm:grid-cols-3">
            {NAV_COLUMNS.map((col) => (
              <div key={col.title} className="space-y-3">
                <h3 className="text-[13px] font-medium text-[var(--text-primary)]">
                  {col.title}
                </h3>
                <ul className="space-y-2 text-[14px] text-[var(--text-secondary)]">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[4px]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="space-y-3">
              <h3 className="text-[13px] font-medium text-[var(--text-primary)]">Tautan</h3>
              <ul className="space-y-2 text-[14px] text-[var(--text-secondary)]">
                <li>
                  <Link
                    href="/preview"
                    className="transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[4px]"
                  >
                    Pratinjau 3D
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[4px]"
                  >
                    Panel admin
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={scrollToTop}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-left transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[4px]"
                  >
                    <span>Kembali ke atas</span>
                    <ArrowUp className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom meta bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-[var(--border-hairline)] pt-6 font-mono text-[12px] text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p className="tabular-nums">© 2026 Adha Rafi Nurfaiz</p>
          <p>Purwokerto, Jawa Tengah</p>
        </div>
      </div>
    </footer>
  );
}
