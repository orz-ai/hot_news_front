"use client";

import { Popover } from '@headlessui/react';
import { useEffect, useMemo, useState } from 'react';

interface DatePickerProps {
  id: string;
  value: string;
  max: string;
  label: string;
  locale: string;
  disabled?: boolean;
  onChange: (value: string) => void;
}

function utcDate(value: string): Date {
  return new Date(`${value}T00:00:00Z`);
}

function changeMonth(month: string, offset: number): string {
  const date = utcDate(`${month}-01`);
  date.setUTCMonth(date.getUTCMonth() + offset);
  return date.toISOString().slice(0, 7);
}

export default function DatePicker({ id, value, max, label, locale, disabled, onChange }: DatePickerProps) {
  const [month, setMonth] = useState(value.slice(0, 7) || '2000-01');
  useEffect(() => { if (value) setMonth(value.slice(0, 7)); }, [value]);

  const monthTitle = new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long', timeZone: 'UTC' }).format(utcDate(`${month}-01`));
  const weekdays = useMemo(() => Array.from({ length: 7 }, (_, index) => {
    const date = new Date(Date.UTC(2024, 0, 1 + index)); // Monday through Sunday
    return new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' }).format(date);
  }), [locale]);
  const days = useMemo(() => {
    const first = utcDate(`${month}-01`);
    const firstWeekday = (first.getUTCDay() + 6) % 7;
    first.setUTCDate(1 - firstWeekday);
    return Array.from({ length: 42 }, (_, index) => {
      const day = new Date(first);
      day.setUTCDate(first.getUTCDate() + index);
      return { value: day.toISOString().slice(0, 10), day: day.getUTCDate() };
    });
  }, [month]);

  return (
    <Popover className="relative min-w-0 flex-1">
      {({ close }) => (
        <>
          <Popover.Button id={id} disabled={disabled} aria-label={label} onClick={() => { if (value) setMonth(value.slice(0, 7)); }} className="flex w-full min-w-0 items-center justify-between gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-left text-sm text-gray-900 outline-none hover:border-primary-300 focus-visible:ring-2 focus-visible:ring-primary-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-600 dark:bg-gray-700 dark:text-white">
            <span className="truncate tabular-nums">{value || '—'}</span>
            <svg className="h-4 w-4 shrink-0 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 2v4m8-4v4M3 9h18M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" /></svg>
          </Popover.Button>
          <Popover.Panel className="absolute left-1/2 z-50 mt-2 w-72 max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-2xl border border-gray-200 bg-white p-4 shadow-xl focus:outline-none dark:border-gray-700 dark:bg-gray-800 sm:left-0 sm:translate-x-0">
            <div className="mb-4 flex items-center justify-between gap-2">
              <button type="button" aria-label={locale === 'zh-CN' ? '上个月' : 'Previous month'} onClick={() => setMonth(changeMonth(month, -1))} className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-500 dark:text-gray-300 dark:hover:bg-gray-700">‹</button>
              <span aria-live="polite" className="text-sm font-semibold text-gray-900 dark:text-white">{monthTitle}</span>
              <button type="button" aria-label={locale === 'zh-CN' ? '下个月' : 'Next month'} disabled={month >= max.slice(0, 7)} onClick={() => setMonth(changeMonth(month, 1))} className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-30 dark:text-gray-300 dark:hover:bg-gray-700">›</button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
              {weekdays.map((day, index) => <span key={index} className="py-1 text-xs text-gray-400">{day}</span>)}
              {days.map((day) => {
                const selected = day.value === value;
                const currentMonth = day.value.startsWith(month);
                return <button key={day.value} type="button" aria-label={day.value} aria-pressed={selected} disabled={day.value > max} onClick={() => { onChange(day.value); close(); }} className={`flex h-9 w-full items-center justify-center rounded-lg text-sm tabular-nums focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-25 ${selected ? 'bg-primary-600 font-semibold text-white' : currentMonth ? 'text-gray-700 hover:bg-primary-50 hover:text-primary-600 dark:text-gray-200 dark:hover:bg-gray-700' : 'text-gray-400 hover:bg-gray-100 dark:text-gray-500 dark:hover:bg-gray-700'}`}>{day.day}</button>;
              })}
            </div>
          </Popover.Panel>
        </>
      )}
    </Popover>
  );
}
