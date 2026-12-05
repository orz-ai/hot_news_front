"use client";

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocale } from 'next-intl';
import { Listbox } from '@headlessui/react';
import LocalTime from '@/components/LocalTime';
import PlatformCardSkeleton from '@/components/PlatformCardSkeleton';
import PlatformIcon from '@/components/PlatformIcon';
import DatePicker from '@/components/DatePicker';
import { HotItem } from '@/components/PlatformCard';
import { historyMessages } from '@/lib/history-i18n';
import { usePlatformI18n } from '@/lib/platform-i18n';
import { fetchAllPlatformsData, getUtcDateString } from '@/utils/api';
import { PLATFORMS } from '@/constants/platforms';
import type { PlatformType, TrendingItem } from '@/types';

type Filters = { date: string; platform: string; keyword: string };
type Data = Partial<Record<PlatformType, TrendingItem[]>>;

function validDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function readFilters(): Filters {
  const params = new URLSearchParams(window.location.search);
  const date = params.get('date') || '';
  const platform = params.get('platform') || '';
  return { date: validDate(date) && date <= getUtcDateString() ? date : getUtcDateString(), platform: PLATFORMS.some((item) => item.code === platform) ? platform : '', keyword: params.get('q') || '' };
}

function safeUrl(value: string): string | undefined {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : undefined;
  } catch { return undefined; }
}

export default function HistoryClient() {
  const locale = useLocale();
  const t = historyMessages(locale);
  const { translatedPlatforms } = usePlatformI18n();
  const [filters, setFilters] = useState<Filters | null>(null);
  const [data, setData] = useState<Data>({});
  const [state, setState] = useState<'loading' | 'success' | 'error'>('loading');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const sync = () => setFilters(readFilters());
    sync();
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  const update = useCallback((next: Filters, replace = false) => {
    const params = new URLSearchParams();
    params.set('date', next.date);
    if (next.platform) params.set('platform', next.platform);
    if (next.keyword.trim()) params.set('q', next.keyword.trim());
    const url = `${window.location.pathname}?${params.toString()}`;
    if (replace) window.history.replaceState(null, '', url);
    else window.history.pushState(null, '', url);
    setFilters(next);
  }, []);

  useEffect(() => {
    if (!filters) return;
    let cancelled = false;
    setState('loading');
    fetchAllPlatformsData(filters.date).then((response) => {
      if (cancelled) return;
      if (response.status !== '200' || !response.data || typeof response.data !== 'object') {
        setState('error');
        return;
      }
      setData(response.data);
      setState('success');
    }).catch(() => { if (!cancelled) setState('error'); });
    return () => { cancelled = true; };
  }, [filters?.date, attempt]);

  const groups = useMemo(() => {
    if (!filters) return [];
    const term = filters.keyword.trim().toLocaleLowerCase();
    return translatedPlatforms.flatMap((platform) => {
      if (filters.platform && filters.platform !== platform.code) return [];
      const items = data[platform.code];
      if (!Array.isArray(items)) return [];
      const rows = items.map((item, index) => ({ item, rank: (item as TrendingItem & { rank?: string | number }).rank || index + 1 }))
        .filter(({ item }) => item.title && (!term || item.title.toLocaleLowerCase().includes(term)));
      return rows.length ? [{ platform, rows, updatedAt: items[0]?.publish_time }] : [];
    });
  }, [data, filters, translatedPlatforms]);

  const shiftDay = (offset: number) => {
    if (!filters) return;
    const date = new Date(`${filters.date}T00:00:00Z`);
    date.setUTCDate(date.getUTCDate() + offset);
    const value = date.toISOString().slice(0, 10);
    if (value <= getUtcDateString()) update({ ...filters, date: value });
  };

  const hasData = translatedPlatforms.some((platform) => (!filters?.platform || filters.platform === platform.code) && Array.isArray(data[platform.code]) && (data[platform.code]?.length || 0) > 0);
  const totalRows = groups.reduce((total, group) => total + group.rows.length, 0);
  const inputClass = 'block w-full min-w-0 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-gray-900 outline-none focus:border-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white';
  const dateButtonClass = 'flex shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 px-4 text-gray-600 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600';
  const selectedPlatform = translatedPlatforms.find((platform) => platform.code === filters?.platform);

  return (
    <div className="py-8 md:py-12">
      <div className="mb-8 grid gap-4 rounded-2xl border border-primary-100 bg-gradient-to-br from-primary-50 via-white to-purple-50 p-5 shadow-card dark:border-primary-900/40 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1.2fr)]">
        <div>
          <label htmlFor="history-date" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">{t.date}</label>
          <div className="flex min-w-0 gap-2">
            <button type="button" disabled={!filters} aria-label={t.previous} title={t.previous} onClick={() => shiftDay(-1)} className={dateButtonClass}>‹</button>
            <DatePicker id="history-date" label={t.date} locale={locale} value={filters?.date || ''} max={getUtcDateString()} disabled={!filters} onChange={(date) => { if (filters) update({ ...filters, date }); }} />
            <button type="button" aria-label={t.next} title={t.next} disabled={!filters || filters.date >= getUtcDateString()} onClick={() => shiftDay(1)} className={dateButtonClass}>›</button>
          </div>
        </div>
        <Listbox value={filters?.platform || ''} onChange={(platform: string) => filters && update({ ...filters, platform })} disabled={!filters}>
          <div className="relative min-w-0">
            <Listbox.Label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">{t.platform}</Listbox.Label>
            <Listbox.Button className={`${inputClass} flex items-center justify-between gap-3 text-left disabled:opacity-40`}>
              <span className="flex min-w-0 items-center gap-2">
                {selectedPlatform && (
                  <PlatformIcon
                    code={selectedPlatform.code}
                    icon={selectedPlatform.icon}
                    name={selectedPlatform.name}
                    color={selectedPlatform.color}
                    size={20}
                  />
                )}
                <span className="truncate">{selectedPlatform?.name || t.allPlatforms}</span>
              </span>
              <svg className="h-4 w-4 shrink-0 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m6 9 6 6 6-6" /></svg>
            </Listbox.Button>
            <Listbox.Options className="absolute left-0 right-0 z-50 mt-2 max-h-[300px] overflow-y-auto rounded-xl border border-gray-200 bg-white py-2 shadow-lg outline-none dark:border-gray-700 dark:bg-gray-800">
              {[{ code: '', name: t.allPlatforms, icon: undefined, color: undefined }, ...translatedPlatforms].map((platform) => (
                <Listbox.Option key={platform.code} value={platform.code} className={({ active, selected }) => `cursor-pointer px-4 py-2.5 text-sm ${active ? 'bg-gray-50 dark:bg-gray-700' : ''} ${selected ? 'font-medium text-primary-600 dark:text-primary-400' : 'text-gray-900 dark:text-gray-100'}`}>
                  <span className="flex items-center gap-2.5">
                    {platform.code && (
                      <PlatformIcon
                        code={platform.code as PlatformType}
                        icon={platform.icon}
                        name={platform.name}
                        color={platform.color}
                        size={20}
                      />
                    )}
                    <span>{platform.name}</span>
                  </span>
                </Listbox.Option>
              ))}
            </Listbox.Options>
          </div>
        </Listbox>
        <div><label htmlFor="history-keyword" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">{t.keyword}</label><input id="history-keyword" value={filters?.keyword || ''} placeholder={t.keywordPlaceholder} onChange={(e) => filters && update({ ...filters, keyword: e.target.value }, true)} className={inputClass} /></div>
      </div>
      {state === 'loading' ? (
        <div role="status" className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <span className="sr-only">{t.loading}</span>
          {translatedPlatforms.filter((platform) => !filters?.platform || filters.platform === platform.code).map((platform) => <PlatformCardSkeleton key={platform.code} />)}
        </div>
      ) : state === 'error' ? (
        <div role="alert" className="rounded-2xl border border-red-100 bg-red-50 p-6 text-sm text-red-700 dark:border-red-900 dark:bg-red-900/20 dark:text-red-300">{t.error} <button type="button" onClick={() => setAttempt((n) => n + 1)} className="ml-2 font-semibold underline">{t.retry}</button></div>
      ) : groups.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-200 p-12 text-center text-sm text-gray-500 dark:border-gray-700">{hasData ? t.noMatches : t.noData}</div>
      ) : (
        <>
          <p className="mb-4 text-sm text-gray-500">{totalRows} {t.results}</p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {groups.map(({ platform, rows, updatedAt }) => (
              <section key={platform.code} className="flex h-[440px] min-w-0 flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-card dark:border-gray-700 dark:bg-gray-800" aria-label={platform.name}>
                <div className="flex items-center justify-between gap-3 px-6 pb-3 pt-6">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <PlatformIcon
                      code={platform.code}
                      icon={platform.icon}
                      name={platform.name}
                      color={platform.color}
                      size={28}
                    />
                    <h2 className="min-w-0 truncate text-lg font-bold text-gray-900 dark:text-white">{platform.name}</h2>
                  </div>
                  <span className="shrink-0 rounded-full px-2.5 py-1 text-xs font-medium" style={{ backgroundColor: `${platform.color || '#64748b'}15`, color: platform.color || '#64748b' }}>{rows.length} {t.results}</span>
                </div>
                <ol className="min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain px-6 pb-4 custom-scrollbar">
                  {rows.map(({ item, rank }, index) => {
                    const url = safeUrl(item.url);
                    return <li key={`${rank}-${index}`}><HotItem item={{ ...item, url: url || '' }} rank={rank} platformColor={platform.color} /></li>;
                  })}
                </ol>
                <div className="border-t border-gray-100 px-6 py-3 text-xs text-gray-500 dark:border-gray-700">{updatedAt ? <>{t.localTime} <LocalTime value={updatedAt} /></> : '\u00a0'}</div>
              </section>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
