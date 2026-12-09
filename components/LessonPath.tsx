'use client';
import Link from 'next/link';
import { t, tx, type Locale } from '@/lib/i18n';
import { LESSONS } from '@/lib/lessons';
import { LIFE_LESSONS } from '@/lib/lessons-life';
import { useProgress, resetProgress } from '@/lib/progress';
import Account from './Account';
import OfflineCard from './OfflineCard';
import ReminderCard from './ReminderCard';
import Stats from './Stats';

export default function LessonPath({ locale }: { locale: Locale }) {
  const d = t(locale);
  const p = useProgress();
  const firstOpen = p ? LESSONS.findIndex((l) => !p.lessons[l.id]) : 0;
  return (
    <>
      <Stats locale={locale} />
      <Account locale={locale} />
      <OfflineCard locale={locale} />
      <ReminderCard locale={locale} />
      <ol className="path">
        {LESSONS.map((l, i) => {
          const rec = p?.lessons[l.id];
          // Lessons unlock in order; done lessons and the next one are open (all, if the account unlocks all).
          const open = rec || p?.unlockAll || i === firstOpen || firstOpen === -1;
          const state = rec ? 'done' : open ? 'open' : 'locked';
          const body = (
            <>
              <span className="path-num">{rec ? '✓' : l.number}</span>
              <span className="path-text">
                <strong>{tx(l.title, locale)}</strong>
                <span className="muted small">
                  {tx(l.objective, locale)} · {l.minutes} {d.minutes}
                </span>
              </span>
              <span className="path-state small">
                {rec ? `${d.best}: ${rec.best}%` : state === 'locked' ? d.locked : ''}
              </span>
            </>
          );
          return (
            <li key={l.id} className={`path-item ${state}`}>
              {l.id === LIFE_LESSONS[0].id && <h2 className="path-section">{d.lifeSection}</h2>}
              {open ? (
                <Link href={`/${locale}/lesson/${l.id}/`}>{body}</Link>
              ) : (
                <div aria-disabled="true">{body}</div>
              )}
            </li>
          );
        })}
      </ol>
      <p className="muted small">
        {d.progressNote}{' '}
        <button
          className="linklike"
          onClick={() => {
            if (confirm(d.resetConfirm)) resetProgress();
          }}
        >
          {d.resetProgress}
        </button>
      </p>
    </>
  );
}
