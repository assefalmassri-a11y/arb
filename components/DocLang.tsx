'use client';
import { useEffect } from 'react';
import { dir, type Locale } from '@/lib/i18n';

/** Keeps <html lang/dir> in sync with the current route's locale and remembers it. */
export default function DocLang({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir(locale);
    try {
      localStorage.setItem('awm-locale', locale);
    } catch {}
  }, [locale]);
  return null;
}
