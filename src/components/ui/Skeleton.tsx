/**
 * Skeleton Loading Components
 */

'use client';

import { type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('skeleton animate-pulse', className)}
      {...props}
    />
  );
}

export function SkeletonText({ lines = 3, className, ...props }: { lines?: number } & HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('space-y-2', className)} {...props}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} className={cn('h-4 rounded', i === lines - 1 && 'w-3/4')} />
      ))}
    </div>
  );
}

export function SkeletonCard({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('space-y-4', className)} {...props}>
      <Skeleton className="h-40 w-full rounded-2xl" />
      <SkeletonText lines={3} />
      <div className="flex items-center gap-4">
        <Skeleton className="h-8 w-24 rounded-xl" />
        <Skeleton className="h-8 w-24 rounded-xl" />
      </div>
    </div>
  );
}

export function SkeletonFlightCard({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('card p-6 space-y-4', className)} {...props}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-2">
          <Skeleton className="h-5 w-32 rounded" />
          <Skeleton className="h-4 w-48 rounded" />
        </div>
        <Skeleton className="h-10 w-24 rounded-xl" />
      </div>
      <div className="flex items-center justify-between">
        <SkeletonText lines={2} className="flex-1" />
        <Skeleton className="h-10 w-28 rounded-xl" />
      </div>
    </div>
  );
}

export function SkeletonTripCard({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('card p-6 space-y-4', className)} {...props}>
      <div className="flex items-center justify-between">
        <SkeletonText lines={1} className="w-48" />
        <Skeleton className="h-6 w-24 rounded-full" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <SkeletonText lines={2} />
        <SkeletonText lines={2} />
      </div>
      <div className="flex items-center gap-4">
        <Skeleton className="h-10 w-24 rounded-xl" />
        <Skeleton className="h-10 w-24 rounded-xl" />
      </div>
    </div>
  );
}