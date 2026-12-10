'use client';
import { useState } from 'react';
import Link from 'next/link';
import { tx, glossLocale, type Locale } from '@/lib/i18n';
import { tp } from '@/lib/i18n-practice';
import { VERBS, verbHeadword, verbProgressId } from '@/lib/verbs';
import { verbSteps } from '@/lib/quiz';
import { completePractice, useProgress } from '@/lib/progress';
import Quiz from './Quiz';
import GuideSteps from './GuideSteps';

/** How verbs work (step by step), all verbs as cards, plus a mixed drill over every verb. */
export default function VerbList({ locale }: { locale: Locale }) {
  const p = tp(locale);
  const progress = useProgress();
  const [quiz, setQuiz] = useState(false);
  if (quiz) {
    return (
      <Quiz
        locale={locale}
        title={p.verbDrillAll}
        build={(rand) => verbSteps(VERBS, locale, rand, 12)}
        onFinish={(score, correct) => completePractice(verbProgressId('all'), score, correct)}
        backHref={`/${locale}/verbs/`}
        backLabel={p.verbs}
      />
    );
  }
  return (
    <>
      <GuideSteps id="verbs" title={p.howVerbsWork} locale={locale} />
      <div className="actions">
        <button className="btn primary" onClick={() => setQuiz(true)}>
          {p.verbDrillAll}
        </button>
      </div>
      <div className="story-grid">
        {VERBS.map((v) => {
          const h = verbHeadword(v);
          const done = !!progress?.lessons[verbProgressId(v.id)];
          return (
            <Link key={v.id} href={`/${locale}/verbs/${v.id}/`} className={`card story-card ${done ? 'read' : ''}`}>
              <span className="ar story-card-title" lang="ar" dir="rtl">
                {h.past.ar} / {h.present.ar}
              </span>
              <span className="muted small">
                {h.past.latin} · {tx(v, glossLocale(locale))}
              </span>
              {done && <span className="story-read">✓ {p.doneMark}</span>}
            </Link>
          );
        })}
      </div>
    </>
  );
}
