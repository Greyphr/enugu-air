/**
 * Badge Component
 */

'use client';

import { type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'accent' | 'success' | 'warning' | 'error' | 'neutral' | 'status';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
}

const statusVariants: Record<string, string> = {
  scheduled: 'status-scheduled',
  check_in: 'status-check-in',
  boarding: 'status-boarding',
  departed: 'status-departed',
  in_air: 'status-in-air',
  landed: 'status-landed',
  delayed: 'status-delayed',
  cancelled: 'status-cancelled',
  diverted: 'status-diverted',
  unknown: 'status-unknown',
};

export function Badge({
  variant = 'neutral',
  size = 'md',
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  const variantClasses = {
    primary: 'badge-primary',
    accent: 'badge-accent',
    success: 'badge-success',
    warning: 'badge-warning',
    error: 'badge-error',
    neutral: 'badge-neutral',
    status: '', // handled separately
  };

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-0.5 text-xs',
    lg: 'px-3 py-1 text-sm',
  };

  const statusClass = statusVariants[children as string] || '';

  return (
    <span
      className={cn(
        'badge',
        variant === 'status' ? statusClass : variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full mr-1.5 bg-current')} aria-hidden="true" />}
      {children}
    </span>
  );
}

// Flight-specific status badge
export function FlightStatusBadge({ status }: { status: string }) {
  return <Badge variant="status">{status.replace('_', ' ')}</Badge>;
}