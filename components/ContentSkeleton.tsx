import type { ReactNode } from 'react';

interface SkeletonProps {
  label: string;
}

function SkeletonBlock({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`motion-safe:animate-pulse rounded-lg bg-gray-200 dark:bg-gray-700 ${className}`} />;
}

function SkeletonStatus({ label, children, className = '' }: SkeletonProps & { children: ReactNode; className?: string }) {
  return (
    <div role="status" aria-busy="true" className={className}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}

export function HotSummarySkeleton({ label }: SkeletonProps) {
  return (
    <SkeletonStatus label={label} className="min-h-[220px] rounded-2xl bg-white/70 p-6 dark:bg-gray-800/60">
      <SkeletonBlock className="h-5 w-28" />
      <div className="mt-6 space-y-3">
        <SkeletonBlock className="h-4 w-full" />
        <SkeletonBlock className="h-4 w-11/12" />
        <SkeletonBlock className="h-4 w-4/5" />
        <SkeletonBlock className="mt-6 h-4 w-2/5" />
        <SkeletonBlock className="h-4 w-full" />
        <SkeletonBlock className="h-4 w-5/6" />
      </div>
    </SkeletonStatus>
  );
}

export function KeywordChipsSkeleton({ label }: SkeletonProps) {
  const widths = ['w-16', 'w-24', 'w-20', 'w-28', 'w-14', 'w-24', 'w-32', 'w-20', 'w-16', 'w-28', 'w-24', 'w-20'];

  return (
    <SkeletonStatus label={label} className="flex min-h-[112px] flex-wrap content-start gap-3 py-2">
      {widths.map((width, index) => (
        <SkeletonBlock key={index} className={`${width} ${index % 4 === 0 ? 'h-9' : 'h-8'} rounded-full`} />
      ))}
    </SkeletonStatus>
  );
}

export function TopicDistributionSkeleton({ label }: SkeletonProps) {
  return (
    <SkeletonStatus label={label} className="py-1">
      <div className="mb-6 grid grid-cols-2 gap-6">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index}>
            <div className="mb-2 flex items-center justify-between gap-3">
              <SkeletonBlock className="h-4 w-16" />
              <SkeletonBlock className="h-3 w-10" />
            </div>
            <SkeletonBlock className="h-2 w-full rounded-full" />
          </div>
        ))}
      </div>
      <SkeletonBlock className="mb-3 h-4 w-24" />
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="rounded-lg border border-gray-100 p-3 dark:border-gray-700">
            <SkeletonBlock className="mb-3 h-4 w-3/4" />
            <SkeletonBlock className="h-1.5 w-full rounded-full" />
          </div>
        ))}
      </div>
    </SkeletonStatus>
  );
}

export function PlatformRankingsSkeleton({ label }: SkeletonProps) {
  return (
    <SkeletonStatus label={label} className="space-y-5 py-1">
      {Array.from({ length: 7 }).map((_, index) => (
        <div key={index}>
          <div className="mb-2 flex items-center gap-3">
            <SkeletonBlock className="h-8 w-8 shrink-0" />
            <SkeletonBlock className="h-6 w-6 shrink-0 rounded-full" />
            <SkeletonBlock className="h-4 w-24" />
            <div className="ml-auto flex items-center gap-2">
              <SkeletonBlock className="h-5 w-14 rounded-full" />
              <SkeletonBlock className="h-6 w-16 rounded-full" />
            </div>
          </div>
          <SkeletonBlock className="h-2 w-full rounded-full" />
        </div>
      ))}
    </SkeletonStatus>
  );
}

export function TimeDistributionSkeleton({ label }: SkeletonProps) {
  return (
    <SkeletonStatus label={label} className="py-1">
      <SkeletonBlock className="mb-4 h-4 w-24" />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="rounded-lg border border-gray-100 p-4 dark:border-gray-700">
            <SkeletonBlock className="mx-auto h-6 w-14" />
            <SkeletonBlock className="mx-auto mt-2 h-3 w-12" />
            <SkeletonBlock className="mt-3 h-2 w-full rounded-full" />
          </div>
        ))}
      </div>
      <div className="mt-6 border-t border-gray-100 pt-5 dark:border-gray-700">
        <SkeletonBlock className="mb-3 h-4 w-24" />
        <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="flex items-center gap-2 px-3 py-2">
              <SkeletonBlock className="h-4 w-4 shrink-0 rounded-full" />
              <SkeletonBlock className="h-3 w-16" />
              <SkeletonBlock className="ml-auto h-3 w-12" />
            </div>
          ))}
        </div>
      </div>
    </SkeletonStatus>
  );
}

export function CrossPlatformTopicsSkeleton({ label }: SkeletonProps) {
  return (
    <SkeletonStatus label={label} className="divide-y divide-gray-100 dark:divide-gray-700">
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={index} className="p-6">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <SkeletonBlock className="h-6 w-48 max-w-full" />
            <div className="ml-auto flex gap-2">
              <SkeletonBlock className="h-6 w-20 rounded-full" />
              <SkeletonBlock className="h-6 w-24 rounded-full" />
            </div>
          </div>
          <div className="mb-4 flex flex-wrap gap-2">
            {Array.from({ length: 4 }).map((_, chipIndex) => (
              <SkeletonBlock key={chipIndex} className="h-6 w-24 rounded-full" />
            ))}
          </div>
          <div className="space-y-3">
            {Array.from({ length: 2 }).map((_, itemIndex) => (
              <div key={itemIndex} className="flex items-center gap-3 rounded-lg border border-gray-100 p-3 dark:border-gray-700">
                <SkeletonBlock className="h-6 w-6 shrink-0 rounded-full" />
                <div className="flex-1 space-y-2">
                  <SkeletonBlock className="h-4 w-4/5" />
                  <SkeletonBlock className="h-1.5 w-2/5 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </SkeletonStatus>
  );
}

export function TrendingListSkeleton({ label, rows = 8 }: SkeletonProps & { rows?: number }) {
  return (
    <SkeletonStatus label={label} className="space-y-3 p-4">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="flex items-center gap-3">
          <SkeletonBlock className="h-6 w-6 shrink-0" />
          <SkeletonBlock className={`h-4 ${index % 4 === 0 ? 'w-10/12' : index % 4 === 1 ? 'w-full' : index % 4 === 2 ? 'w-11/12' : 'w-4/5'}`} />
        </div>
      ))}
    </SkeletonStatus>
  );
}

export function TopicHeatSkeleton({ label }: SkeletonProps) {
  return (
    <SkeletonStatus label={label} className="space-y-6 py-1">
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 7 }).map((_, index) => (
          <SkeletonBlock key={index} className={`${index % 2 === 0 ? 'w-20' : 'w-16'} h-7 rounded-full`} />
        ))}
      </div>
      <div className="overflow-hidden rounded-xl border border-gray-100 dark:border-gray-700">
        <div className="grid grid-cols-6 gap-4 bg-gray-50 px-4 py-3 dark:bg-gray-750">
          {Array.from({ length: 6 }).map((_, index) => (
            <SkeletonBlock key={index} className="h-4 w-full max-w-20" />
          ))}
        </div>
        {Array.from({ length: 6 }).map((_, row) => (
          <div key={row} className="grid grid-cols-6 items-center gap-4 border-t border-gray-100 px-4 py-3 dark:border-gray-700">
            {Array.from({ length: 6 }).map((_, column) => (
              <SkeletonBlock
                key={column}
                className={column === 0 ? 'h-4 w-full max-w-24' : 'mx-auto h-10 w-10 rounded-md'}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-6">
        {Array.from({ length: 4 }).map((_, index) => (
          <SkeletonBlock key={index} className="h-4 w-20" />
        ))}
      </div>
    </SkeletonStatus>
  );
}

export function TrendPredictionSkeleton({ label }: SkeletonProps) {
  return (
    <SkeletonStatus label={label} className="space-y-6 py-1">
      {Array.from({ length: 2 }).map((_, index) => (
        <div key={index} className="rounded-xl bg-gray-50 p-5 dark:bg-gray-750">
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <div className="flex-1">
              <div className="mb-3 flex gap-2">
                <SkeletonBlock className="h-5 w-16 rounded-full" />
                <SkeletonBlock className="h-5 w-14 rounded-full" />
              </div>
              <SkeletonBlock className="h-6 w-3/4" />
            </div>
            <SkeletonBlock className="h-16 w-16 shrink-0 rounded-full" />
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 4 }).map((_, chipIndex) => (
                <SkeletonBlock key={chipIndex} className="h-6 w-16 rounded-full" />
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 3 }).map((_, chipIndex) => (
                <SkeletonBlock key={chipIndex} className="h-6 w-20 rounded-full" />
              ))}
            </div>
          </div>
          <SkeletonBlock className="mt-5 h-12 w-full" />
        </div>
      ))}
    </SkeletonStatus>
  );
}

export function TrendComparisonSkeleton({ label }: SkeletonProps) {
  return (
    <SkeletonStatus label={label} className="mt-6">
      <SkeletonBlock className="mb-4 h-6 w-32" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, cardIndex) => (
          <div key={cardIndex} className="rounded-xl border border-gray-100 p-5 dark:border-gray-700">
            <SkeletonBlock className="mb-4 h-4 w-28" />
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, rowIndex) => (
                <div key={rowIndex}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <SkeletonBlock className="h-4 w-24" />
                    <SkeletonBlock className="h-4 w-12" />
                  </div>
                  <SkeletonBlock className="h-2 w-full rounded-full" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SkeletonStatus>
  );
}

export function TrendHeatmapSkeleton({ label }: SkeletonProps) {
  return (
    <SkeletonStatus label={label} className="mt-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <SkeletonBlock className="h-6 w-36" />
        <SkeletonBlock className="h-8 w-32 rounded-lg" />
      </div>
      <div className="overflow-hidden rounded-xl border border-gray-100 dark:border-gray-700">
        <div className="grid grid-cols-6 gap-4 bg-gray-50 px-4 py-3 dark:bg-gray-750">
          {Array.from({ length: 6 }).map((_, index) => (
            <SkeletonBlock key={index} className={index === 0 ? 'h-4 w-16' : 'mx-auto h-4 w-20'} />
          ))}
        </div>
        {Array.from({ length: 6 }).map((_, row) => (
          <div key={row} className="grid grid-cols-6 items-center gap-4 border-t border-gray-100 px-4 py-3 dark:border-gray-700">
            <SkeletonBlock className="h-4 w-20 max-w-full" />
            {Array.from({ length: 5 }).map((_, column) => (
              <SkeletonBlock key={column} className="mx-auto h-8 w-8 rounded-md" />
            ))}
          </div>
        ))}
      </div>
    </SkeletonStatus>
  );
}

export function TrendTimelineSkeleton({ label }: SkeletonProps) {
  return (
    <SkeletonStatus label={label} className="mt-6">
      <SkeletonBlock className="mb-4 h-6 w-40" />
      <div className="rounded-xl border border-gray-100 p-5 dark:border-gray-700">
        <div className="flex h-64 items-end gap-1 border-b border-gray-100 pb-6 dark:border-gray-700">
          {Array.from({ length: 24 }).map((_, index) => (
            <SkeletonBlock
              key={index}
              className={`flex-1 rounded-b-sm ${index % 5 === 0 ? 'h-3/5' : index % 3 === 0 ? 'h-2/5' : 'h-1/4'}`}
            />
          ))}
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex items-center gap-2">
              <SkeletonBlock className="h-4 w-4 rounded-full" />
              <SkeletonBlock className="h-4 w-20" />
            </div>
          ))}
        </div>
      </div>
    </SkeletonStatus>
  );
}
