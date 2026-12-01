'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { t, glossLocale, type Locale } from '@/lib/i18n';
import { ALL_WORDS, siblings } from '@/lib/lessons';
import { meaningQuestion, letterQuestion, rng, type Step } from '@/lib/exercises';
import { loadProgress, dueWordIds, recordReview, useProgress } from '@/lib/progress';
import ChoiceQuestion from './ChoiceQuestion';

const SESSION_SIZE = 15;

export default function ReviewSession({ locale }: { locale: Locale }) {
  const d = t(locale);
  const gl = glossLocale(locale);
  const progress = useProgress();
  const [steps, setSteps] = useState<Step[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [round, setRound] = useState(0);

  useEffect(() => {
    const p = loadProgress();
    const rand = rng(Date.now());
    const due = dueWordIds(p).slice(0, SESSION_SIZE).map((id) => ALL_WORDS[id]).filter(Boolean);
    setSteps(due.map((w) => (w.letter ? letterQuestion(w, siblings(w.id), rand) : meaningQuestion(w, siblings(w.id), gl, rand))));
    setIdx(0);
  }, [gl, round]);

  if (!steps || !progress) return null;
  const totalTracked = Object.keys(progress.review).length;

  if (totalTracked === 0) {
    return (
      <div className="card">
        <p>{d.reviewEmpty}</p>
        <Link className="btn primary" href={`/${locale}/learn/`}>
          {d.learn}
        </Link>
      </div>
    );
  }
  if (idx >= steps.length) {
    return (
      <div className="card">
        <p>{d.reviewAllDone}</p>
        <div className="hero-actions">
          <Link className="btn primary" href={`/${locale}/learn/`}>
            {d.learn}
          </Link>
          {dueWordIds(progress).length > 0 && (
            <button className="btn secondary" onClick={() => setRound((r) => r + 1)}>
              {d.review} ({dueWordIds(progress).length})
            </button>
          )}
        </div>
      </div>
    );
  }
  const step = steps[idx] as Extract<Step, { type: 'choice' }>;
  return (
    <div className="lesson">
      <p className="muted small">
        {steps.length - idx} {d.remaining}
      </p>
      <ChoiceQuestion
        key={`${round}-${idx}`}
        step={step}
        locale={locale}
        showLatin={progress.prefs.showLatin}
        onDone={(c) => {
          recordReview(step.word.id, c);
          setIdx((i) => i + 1);
        }}
      />
    </div>
  );
}
