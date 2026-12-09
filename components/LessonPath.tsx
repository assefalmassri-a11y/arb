'use client';
import Link from 'next/link';
import { t, tx, type Locale } from '@/lib/i18n';
import { LESSONS } from '@/lib/lessons';
import { LIFE_LESSONS } from '@/lib/lessons-life';
import { useProgress, resetProgress } from '@/lib/progress';
import { tp } from '@/lib/i18n-practice';
import { LEVELS, levelOf, levelOpen, testOpen, testId, passed } from '@/lib/levels';
import Account from './Account';
import OfflineCard from './OfflineCard';
import ReminderCard from './ReminderCard';
import Stats from './Stats';

export default function LessonPath({ locale }: { locale: Locale }) {
  const d = t(locale);
  const pr = tp(locale);
  const p = useProgress();
  const firstOpen = p ? LESSONS.findIndex((l) => !p.lessons[l.id]) : 0;
  /** The level test, after the level's last lesson. */
  const testItem = (n: number) => {
    const rec = p?.lessons[testId(n)];
    const ok = passed(p, n);
    const open = testOpen(p, n);
    const level = LEVELS[n - 1];
    const body = (
      <>
        <span className="path-num">{ok ? '✓' : '🏆'}</span>
        <span className="path-text">
          <strong>{pr.levelTest}</strong>
          <span className="muted small">{tx(level.title, locale)}</span>
        </span>
        <span className="path-state small">{rec ? `${d.best}: ${rec.best}%` : open ? '' : pr.testLocked}</span>
      </>
    );
    return (
      <li key={testId(n)} className={`path-item path-test ${ok ? 'done' : open ? 'open' : 'locked'}`}>
        {open ? <Link href={`/${locale}/test/${n}/`}>{body}</Link> : <div aria-disabled="true">{body}</div>}
      </li>
    );
  };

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
          // A new level also needs the previous level's test passed.
          const lvl = levelOf(l.id);
          const lvlOpen = levelOpen(p, lvl);
          const open = rec || p?.unlockAll || ((i === firstOpen || firstOpen === -1) && lvlOpen);
          const endsLevel = LEVELS.find((x) => x.last === l.id);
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
          return [
            <li key={l.id} className={`path-item ${state}`}>
              {l.id === LIFE_LESSONS[0].id && <h2 className="path-section">{d.lifeSection}</h2>}
              {open ? (
                <Link href={`/${locale}/lesson/${l.id}/`}>{body}</Link>
              ) : (
                <div aria-disabled="true">{body}</div>
              )}
            </li>,
            endsLevel && testItem(endsLevel.n),
          ];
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
