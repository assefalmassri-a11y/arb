'use client';
import { useState } from 'react';
import Link from 'next/link';
import { t, tx, glossLocale, type Locale } from '@/lib/i18n';
import { tp, fmt } from '@/lib/i18n-practice';
import { ALL_WORDS, siblings } from '@/lib/lessons';
import { meaningQuestion, letterQuestion } from '@/lib/exercises';
import type { ChoiceStep } from '@/lib/quiz';
import { recordReview, useProgress, XP_CORRECT } from '@/lib/progress';
import { spokenText } from '@/lib/audio';
import AudioButton from './AudioButton';
import Quiz from './Quiz';

const ROUND = 15;

/** "My mistakes": the words answered wrong, most-missed first, and a round to practise them. */
export default function MistakesList({ locale }: { locale: Locale }) {
  const d = t(locale);
  const p = tp(locale);
  const gl = glossLocale(locale);
  const progress = useProgress();
  const [quiz, setQuiz] = useState(false);
  if (!progress) return null;
  const items = Object.entries(progress.mistakes ?? {})
    .filter(([id]) => ALL_WORDS[id])
    .sort((a, b) => b[1].n - a[1].n || b[1].t - a[1].t);

  if (quiz) {
    const ids = items.slice(0, ROUND).map(([id]) => id);
    return (
      <Quiz
        locale={locale}
        title={p.mistakes}
        build={(rand) =>
          ids.map((id) => {
            const w = ALL_WORDS[id];
            return (w.letter ? letterQuestion(w, siblings(id), rand) : meaningQuestion(w, siblings(id), gl, rand)) as ChoiceStep;
          })
        }
        // Counts as review: reschedules the word and clears it after enough right answers.
        onAnswer={(step, ok) => recordReview(step.word.id, ok)}
        onFinish={(_, correct) => correct * XP_CORRECT}
        backHref={`/${locale}/mistakes/`}
        backLabel={p.mistakes}
      />
    );
  }

  if (!items.length) {
    return (
      <div className="card">
        <p>{p.mistakesEmpty}</p>
        <Link className="btn primary" href={`/${locale}/practice/`}>
          {p.backToPractice}
        </Link>
      </div>
    );
  }
  return (
    <>
      <div className="actions">
        <button className="btn primary" onClick={() => setQuiz(true)}>
          {p.practiseMistakes} ({Math.min(items.length, ROUND)})
        </button>
      </div>
      <ul className="card example-list">
        {items.map(([id, m]) => {
          const w = ALL_WORDS[id];
          return (
            <li key={id}>
              <span className="ar" lang="ar" dir="rtl">
                {w.ar}
              </span>
              <AudioButton id={id} text={spokenText(w)} label={d.play} />
              <span className="example-meta">
                <span className="latin small">{w.latin}</span>
                <span className="gloss small">{tx(w, gl)}</span>
                <span className="miss-count small">{fmt(p.missedTimes, { n: m.n })}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </>
  );
}
