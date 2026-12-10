'use client';
import Link from 'next/link';
import { t, tx, type Locale } from '@/lib/i18n';
import { tp } from '@/lib/i18n-practice';
import { tr } from '@/lib/i18n-reading';
import { READING_STEPS, readingProgressId } from '@/lib/reading';
import { useProgress } from '@/lib/progress';

/** The "Learn to read" overview: the letters first, then the steps in order, then the stories. */
export default function ReadingPath({ locale }: { locale: Locale }) {
  const d = t(locale);
  const p = tp(locale);
  const r = tr(locale);
  const progress = useProgress();
  return (
    <>
      <p className="muted small read-marks-note">{r.alwaysMarks}</p>
      <ol className="read-path" data-marks>
        <li className="card read-path-intro">
          <strong>{r.firstLetters}</strong>
          <span className="muted small">{r.firstLettersBody}</span>
          <span className="read-path-links">
            <Link href={`/${locale}/letters/`} className="btn secondary small">
              {r.seeLetters}
            </Link>
            <Link href={`/${locale}/write/`} className="btn secondary small">
              ✍️ {r.writeLetters}
            </Link>
          </span>
        </li>
        {READING_STEPS.map((s, i) => {
          const best = progress?.lessons[readingProgressId(s.id)]?.best;
          return (
            <li key={s.id}>
              <Link href={`/${locale}/read/${s.id}/`} className={`card story-card read-step-card ${best !== undefined ? 'read' : ''}`}>
                <span className="story-card-head">
                  <span className="story-num">{i + 1}</span>
                  <span className="ar read-step-ar" lang="ar" dir="rtl">
                    {s.title.ar}
                  </span>
                </span>
                {locale !== 'ar' && <strong>{tx(s.title, locale)}</strong>}
                <span className="muted small">{tx(s.goal, locale)}</span>
                <span className="ar read-step-sample" lang="ar" dir="rtl">
                  {s.items
                    .slice(0, 3)
                    .map((x) => x.ar)
                    .join(' · ')}
                </span>
                {best !== undefined && (
                  <span className="story-read">
                    ✓ {p.doneMark} · {p.bestScore}: {best}%
                  </span>
                )}
              </Link>
            </li>
          );
        })}
        <li className="card read-path-intro">
          <strong>{r.finished}</strong>
          <span className="muted small">{r.finishedBody}</span>
          <span className="read-path-links">
            <Link href={`/${locale}/stories/`} className="btn secondary small">
              {d.stories}
            </Link>
          </span>
        </li>
      </ol>
    </>
  );
}
