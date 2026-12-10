'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LOCALES, LOCALE_NAMES, t, type Locale } from '@/lib/i18n';
import { tp } from '@/lib/i18n-practice';
import { tr } from '@/lib/i18n-reading';
import { useProgress, dueWordIds, stats } from '@/lib/progress';
import { BASE } from '@/lib/base';
import { prepareOffline, useOffline } from '@/lib/offline';
import ThemeToggle from './ThemeToggle';
import SpeedToggle from './SpeedToggle';
import MarksToggle from './MarksToggle';

export default function Header({ locale }: { locale: Locale }) {
  const d = t(locale);
  const path = usePathname() || `/${locale}/`;
  const progress = useProgress();
  const due = progress ? dueWordIds(progress).length : 0;
  const streak = progress ? stats(progress).streak : 0;
  const { online } = useOffline();
  // Keep this language's lessons and the audio saved for offline use.
  useEffect(() => prepareOffline(locale), [locale]);
  const rest = path.replace(/^\/(en|sv|ar|de|fr|ru|uk)(?=\/|$)/, '') || '/';
  const nav = [
    { href: `/${locale}/learn/`, label: d.learn },
    { href: `/${locale}/letters/`, label: d.letters },
    { href: `/${locale}/read/`, label: tr(locale).reading },
    { href: `/${locale}/stories/`, label: d.stories },
    { href: `/${locale}/practice/`, label: tp(locale).practice, also: ['grammar', 'verbs', 'dictation', 'mistakes'] },
    { href: `/${locale}/review/`, label: d.review, badge: due },
  ];
  return (
    <header className="header">
      <div className="container header-inner">
        <Link href={`/${locale}/`} className="logo">
          <span className="logo-mark" aria-hidden>ع</span>
          <span>{d.appName}</span>
        </Link>
        <nav className="nav" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={path.startsWith(n.href) || n.also?.some((x) => path.startsWith(`/${locale}/${x}/`)) ? 'active' : ''}>
              {n.label}
              {n.badge ? <span className="badge">{n.badge}</span> : null}
            </Link>
          ))}
        </nav>
        <div className="header-tools">
          {!online && <span className="offline-chip">{d.offlineNow}</span>}
          {streak > 0 && (
            <Link href={`/${locale}/learn/`} className="streak-chip" title={`${streak} ${d.streakDays}`}>
              🔥 {streak}
            </Link>
          )}
          <MarksToggle onLabel={tr(locale).marksOn} offLabel={tr(locale).marksOff} />
          <SpeedToggle slowLabel={d.speedSlow} normalLabel={d.speedNormal} />
          <ThemeToggle label={d.theme} />
          <label className="lang-select">
          <span className="sr-only">{d.language}</span>
          <select
            value={locale}
            onChange={(e) => {
              window.location.href = `${BASE}/${e.target.value}${rest}`;
            }}
          >
            {LOCALES.map((l) => (
              <option key={l} value={l}>
                {LOCALE_NAMES[l]}
              </option>
            ))}
          </select>
        </label>
        </div>
      </div>
    </header>
  );
}
