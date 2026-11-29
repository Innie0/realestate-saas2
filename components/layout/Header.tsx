// Header component - Top navigation bar for the dashboard
// Displays page title and user profile information

'use client'; // This component uses client-side features

import React from 'react';
import UsageStatusPill from '@/components/dashboard/UsageStatusPill';

/**
 * HeaderProps - Props for the Header component
 */
interface HeaderProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  actions?: React.ReactNode;
  /** Baseline-aligned title + subtitle on one line (e.g. dashboard home greeting). */
  inline?: boolean;
  /** Larger marketing-style title stack (eyebrow + headline). */
  hero?: boolean;
}

const titleClass =
  'dashboard-page-title font-display text-[1.125rem] font-semibold tracking-[-0.03em] text-foreground truncate sm:text-title';
const heroTitleClass =
  'dashboard-page-title font-display text-2xl font-semibold tracking-[-0.04em] text-foreground sm:text-[1.75rem]';
const subtitleInlineClass = 'text-caption text-muted-foreground truncate';

/**
 * Header component
 * Top bar that shows the current page title and user actions
 */
export default function Header({ title, subtitle, eyebrow, actions, inline = false, hero = false }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-[var(--canvas)]/95 backdrop-blur-md">
      <div className={hero ? 'px-4 py-4 sm:px-7 sm:py-5' : 'px-4 py-2.5 sm:h-[52px] sm:px-7 sm:py-0'}>
        <div className="flex h-full flex-wrap items-center gap-x-3 gap-y-2 sm:flex-nowrap sm:justify-between">
          {hero ? (
            <div className="min-w-0 flex-1">
              {eyebrow ? (
                <p className="text-[10px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                  {eyebrow}
                </p>
              ) : null}
              <h1 className={heroTitleClass}>{title}</h1>
              {subtitle ? (
                <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
              ) : null}
            </div>
          ) : inline ? (
            <div className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-baseline sm:gap-2.5">
              <h1 className={titleClass}>{title}</h1>
              {subtitle && <span className={subtitleInlineClass}>{subtitle}</span>}
            </div>
          ) : (
            <div className="min-w-0 flex-1">
              <h1 className={titleClass}>{title}</h1>
              {subtitle && (
                <p className="text-caption text-muted-foreground mt-0.5 truncate">{subtitle}</p>
              )}
            </div>
          )}

          {/* Phones: title and plan pill share the top row, actions wrap to their own row below */}
          {actions && (
            <div className="order-last flex w-full flex-wrap items-center gap-2 sm:order-none sm:w-auto sm:shrink-0">
              {actions}
            </div>
          )}

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <UsageStatusPill className="hidden sm:inline-flex" />
            </div>
        </div>
      </div>
    </header>
  );
}
