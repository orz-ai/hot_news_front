"use client";

import { useRef } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { localeLabels, LOCALE_STORAGE_KEY, SUPPORTED_LOCALES } from '@/lib/i18n';
import styles from './LanguageSwitcher.module.css';

export default function LanguageSwitcher({ theme = 'classic' }: { theme?: 'classic' | 'newspaper' }) {
  const locale = useLocale();
  const t = useTranslations('languageSwitcher');
  const detailsRef = useRef<HTMLDetailsElement>(null);

  const changeLanguage = (nextLocale: string) => {
    if (nextLocale === locale) {
      if (detailsRef.current) detailsRef.current.open = false;
      return;
    }
    localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    window.location.reload();
  };

  return (
    <details ref={detailsRef} className={`${styles.switcher} ${theme === 'newspaper' ? styles.newspaper : ''}`}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false; }}
      onKeyDown={(event) => { if (event.key === 'Escape') { event.currentTarget.open = false; event.currentTarget.querySelector('summary')?.focus(); } }}>
      <summary aria-label={t('label')}>
        {localeLabels[locale as keyof typeof localeLabels] || locale}
        <span className={styles.arrow} aria-hidden="true" />
      </summary>
      <div className={styles.menu}>
        {SUPPORTED_LOCALES.map((item) => (
          <button key={item} type="button" className={item === locale ? styles.selected : ''}
            aria-current={item === locale ? 'true' : undefined} onClick={() => changeLanguage(item)}>
            {localeLabels[item]}{item === locale && <span aria-hidden="true">✓</span>}
          </button>
        ))}
      </div>
    </details>
  );
}
