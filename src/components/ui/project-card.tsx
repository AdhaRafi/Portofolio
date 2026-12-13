'use client';

import * as React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ProjectCardProps extends React.HTMLAttributes<HTMLElement> {
  imgSrc?: string;
  imgClassName?: string;
  preview?: React.ReactNode;
  meta?: string;
  tags?: string[];
  title: string;
  description: string;
  link: string;
  linkText?: string;
  secondaryLink?: string;
  secondaryLinkText?: string;
}

const ProjectCard = React.forwardRef<HTMLElement, ProjectCardProps>(
  (
    {
      className,
      imgSrc,
      imgClassName,
      preview,
      meta,
      tags,
      title,
      description,
      link,
      linkText = 'Lihat proyek',
      secondaryLink,
      secondaryLinkText = 'GitHub',
      ...props
    },
    ref
  ) => {
    return (
      <article
        ref={ref}
        className={cn(
          'group relative flex flex-col overflow-hidden rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-[var(--shadow-sm)] transition-[transform,border-color,box-shadow] duration-500 ease-[var(--ease-out)] hover:-translate-y-1.5 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-float)]',
          className
        )}
        {...props}
      >
        {/* Top 16:9 visual slot with smooth hover zoom */}
        <div className="aspect-video w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-deep)]">
          {imgSrc ? (
            <img
              src={imgSrc}
              alt={title}
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
              className={cn(
                'h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.06]',
                imgClassName
              )}
            />
          ) : (
            <div className="h-full w-full transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.03]">
              {preview}
            </div>
          )}
        </div>

        {/* Content body */}
        <div className="flex flex-1 flex-col p-6">
          {meta && (
            <p className="mb-2 font-mono text-[12px] tabular-nums text-[var(--text-muted)]">
              {meta}
            </p>
          )}

          <h3 className="text-[18px] font-medium leading-snug text-[var(--text-primary)] transition-colors duration-150 group-hover:text-[var(--accent)]">
            {title}
          </h3>

          <p className="mt-3 flex-1 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
            {description}
          </p>

          {tags && tags.length > 0 && (
            <p className="mt-4 truncate font-mono text-[12px] text-[var(--text-muted)]">
              {tags.slice(0, 3).join(' · ')}
            </p>
          )}

          <div className="mt-4 flex items-center justify-between gap-4">
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="group/button inline-flex w-fit items-center gap-2 rounded-[4px] text-[14px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:text-[var(--accent)] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-card)]"
              onClick={(e) => e.stopPropagation()}
            >
              <span>{linkText}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover/button:translate-x-1"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>

            {secondaryLink && (
              <a
                href={secondaryLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-[4px] font-mono text-[12px] text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                onClick={(e) => e.stopPropagation()}
              >
                <span>{secondaryLinkText}</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </article>
    );
  }
);

ProjectCard.displayName = 'ProjectCard';

export { ProjectCard };
