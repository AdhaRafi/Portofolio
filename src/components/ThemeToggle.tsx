'use client';

import * as React from 'react';
import { Moon, Sun } from 'lucide-react';

export type SunMoonTheme = 'light' | 'dark';

export interface ThemeToggleProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'children'> {
  theme?: SunMoonTheme;
  defaultTheme?: SunMoonTheme;
  onThemeChange?: (theme: SunMoonTheme) => void;
  syncDocument?: boolean;
  storageKey?: string;
}

function readDocumentTheme(): SunMoonTheme {
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'dark' || attr === 'light') return attr;
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function applyDocumentTheme(theme: SunMoonTheme) {
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.classList.toggle('dark', theme === 'dark');
}

export function SunMoonThemeToggle({
  theme: controlledTheme,
  defaultTheme = 'dark',
  onThemeChange,
  syncDocument = true,
  storageKey = 'theme',
  className = '',
  onClick,
  ...rest
}: ThemeToggleProps) {
  const isControlled = controlledTheme !== undefined;
  const [internalTheme, setInternalTheme] = React.useState<SunMoonTheme>(defaultTheme);
  const [mounted, setMounted] = React.useState(false);
  const theme = controlledTheme ?? internalTheme;

  React.useEffect(() => {
    if (!isControlled) {
      const stored = storageKey ? window.localStorage.getItem(storageKey) : null;
      const initial: SunMoonTheme =
        stored === 'light' || stored === 'dark'
          ? stored
          : syncDocument
          ? readDocumentTheme()
          : defaultTheme;
      setInternalTheme(initial);
      if (syncDocument) applyDocumentTheme(initial);
    }
    setMounted(true);
  }, [isControlled, defaultTheme, storageKey, syncDocument]);

  React.useEffect(() => {
    if (!syncDocument || isControlled) return;
    const observer = new MutationObserver(() => setInternalTheme(readDocumentTheme()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'class'],
    });
    return () => observer.disconnect();
  }, [syncDocument, isControlled]);

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    const next: SunMoonTheme = theme === 'dark' ? 'light' : 'dark';
    if (!isControlled) setInternalTheme(next);
    if (storageKey) window.localStorage.setItem(storageKey, next);
    if (syncDocument) applyDocumentTheme(next);
    onThemeChange?.(next);
  };

  const isDark = !mounted || theme === 'dark';

  return (
    <button
      type="button"
      data-slot="theme-toggle"
      data-state={theme}
      aria-pressed={!isDark}
      aria-label={isDark ? 'Ganti ke tema terang' : 'Ganti ke tema gelap'}
      title={isDark ? 'Ganti ke tema terang' : 'Ganti ke tema gelap'}
      onClick={toggle}
      className={`inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-page)] ${className}`}
      {...rest}
    >
      {isDark ? (
        <Sun className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      )}
    </button>
  );
}

export default SunMoonThemeToggle;
