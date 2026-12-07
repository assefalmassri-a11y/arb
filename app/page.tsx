'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { LOCALES, LOCALE_NAMES, isLocale } from '@/lib/i18n';
import { BASE } from '@/lib/base';

/** Root: send the visitor to their saved or browser language. */
export default function Root() {
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem('awm-locale');
    } catch {}
    const nav = (navigator.language || 'en').slice(0, 2);
    const loc = saved && isLocale(saved) ? saved : isLocale(nav) ? nav : 'en';
    window.location.replace(`${BASE}/${loc}/`);
  }, []);
  return (
    <main className="container center-page">
      <h1 className="brand-title">
        <span lang="ar">عربي معي</span> · Arabic With Me
      </h1>
      <div className="lang-pick">
        {LOCALES.map((l) => (
          <Link key={l} href={`/${l}/`} className="btn">
            {LOCALE_NAMES[l]}
          </Link>
        ))}
      </div>
    </main>
  );
}
