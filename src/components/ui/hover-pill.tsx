import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface HoverPillProps {
  children: ReactNode;
  tilt?: 'left' | 'right';
  surface?: 'theme' | 'dark';
  href?: string;
  className?: string;
}

export function HoverPill({
  children,
  tilt = 'left',
  surface = 'theme',
  href,
  className,
}: HoverPillProps) {
  const tiltClass = tilt === 'right' ? 'hover:rotate-[2.2deg]' : 'hover:-rotate-[2.5deg]';

  const toneClass =
    surface === 'dark'
      ? 'border-[#f97316]/35 bg-[#f97316]/12 text-[#fb923c] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] hover:border-[#f97316] hover:bg-[#f97316] hover:text-[#140a04] hover:shadow-[0_10px_28px_rgba(249,115,22,0.34)]'
      : 'border-[var(--accent-border)] bg-[var(--accent-subtle)] text-[var(--accent)] shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] hover:shadow-[0_10px_24px_rgba(249,115,22,0.25)]';

  const classes = cn(
    'inline-block align-baseline whitespace-nowrap rounded-full border px-3.5 py-[0.04em] leading-[1.15]',
    'transition-[transform,background-color,color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] will-change-transform',
    'hover:scale-[1.05] motion-reduce:transition-colors motion-reduce:hover:transform-none',
    tiltClass,
    toneClass,
    href
      ? 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-page)]'
      : 'cursor-default',
    className
  );

  if (href) {
    const isExternal = href.startsWith('http');
    return (
      <a
        href={href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return <span className={classes}>{children}</span>;
}
