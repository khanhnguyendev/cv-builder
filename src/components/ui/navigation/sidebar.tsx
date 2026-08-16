'use client';

import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { GripVertical } from '@/components/ui/icons';

export interface SidebarProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  collapsed?: boolean;
  onToggleCollapsed?: () => void;
  width?: number;
}

export function Sidebar({
  children,
  collapsed = false,
  onToggleCollapsed: _onToggleCollapsed,
  width = 264,
  className,
  style,
  ...rest
}: SidebarProps) {
  return (
    <aside
      className={cn(
        'bg-surface-sunken border-r border-stroke-subtle h-full flex flex-col overflow-hidden transition-[width] duration-ds-slow ease-ds-standard',
        className,
      )}
      style={{ width: collapsed ? 68 : width, ...style }}
      {...rest}
    >
      {children}
    </aside>
  );
}

export interface SidebarNavItemProps {
  icon: ReactNode;
  label: string;
  active?: boolean;
  meta?: ReactNode;
  dragHandle?: boolean;
  onClick?: () => void;
  href?: string;
  className?: string;
}

export function SidebarNavItem({
  icon,
  label,
  active = false,
  meta,
  dragHandle = false,
  onClick,
  href,
  className,
}: SidebarNavItemProps) {
  const rowClass = cn(
    'group flex items-center gap-3 h-[38px] px-3 rounded-ds-md text-ds-sm font-medium w-full text-left transition-colors duration-ds-fast ease-ds-standard focus-visible:outline-none focus-visible:shadow-ds-focus',
    active
      ? 'bg-surface-raised text-content-primary shadow-ds-xs font-semibold'
      : 'text-content-secondary hover:bg-surface-raised hover:text-content-primary',
    className,
  );

  const iconWrapClass = cn(
    'inline-flex items-center justify-center shrink-0',
    active ? 'text-accent' : 'text-content-tertiary',
  );

  const content = (
    <>
      {dragHandle && (
        <GripVertical
          className="h-4 w-4 -ml-1 text-content-tertiary opacity-0 group-hover:opacity-100 transition-opacity duration-ds-fast shrink-0"
          aria-hidden
        />
      )}
      <span className={iconWrapClass} aria-hidden>
        {icon}
      </span>
      <span className="flex-1 truncate">{label}</span>
      {meta && <span className="ml-auto shrink-0 inline-flex items-center">{meta}</span>}
    </>
  );

  if (href) {
    return (
      <a href={href} className={rowClass} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={rowClass}>
      {content}
    </button>
  );
}

export interface SidebarSectionProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export function SidebarSection({ title, children, className }: SidebarSectionProps) {
  return (
    <div className={cn('flex flex-col', className)}>
      {title && (
        <div className="text-ds-xs font-semibold uppercase tracking-ds-wide text-content-tertiary px-3 mt-4 mb-2">
          {title}
        </div>
      )}
      {children}
    </div>
  );
}
