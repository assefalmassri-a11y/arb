'use client';
import { useState } from 'react';
import Link from 'next/link';
import { t, tx, dir, glossLocale, type Locale } from '@/lib/i18n';
import { tp } from '@/lib/i18n-practice';
import { tr } from '@/lib/i18n-reading';
import { READING_STEPS, canCheckSpeech, readingAudioId, readingProgressId, type ReadStep } from '@/lib/reading';
import { readingQuizSteps } from '@/lib/quiz';
import { completePractice, useProgress } from '@/lib/progress';
import AudioButton from './AudioButton';
import Quiz from './Quiz';
import PronounceCheck from './PronounceCheck';

/** Arabic examples inside a sentence in another language, kept in their own direction so ؟ and the order stay right. */
function isolateArabic(text: string) {
  return text.split(/([\u0600-\u06FF][\u0600-\u06FF\s]*[\u0600-\u06FF])/).map((part, i) =>
    i % 2 ? (
      <bdi key={i} lang="ar" dir="rtl">
        {part}
      </bdi>
    ) : (
      part
    ),
  );
}

/**
 * One step of "Learn to read": the rule, then every item one under another
 * with its audio, its syllables and the explanation beside it, then a check.
 */
export default function ReadingStep({ step, locale }: { step: ReadStep; locale: Locale }) {
  const d = t(locale);
  const p = tp(locale);
  const r = tr(locale);
  const gl = glossLocale(locale);
  const progress = useProgress();
  const [quiz, setQuiz] = useState(false);
  /** The item whose pronunciation check is open (one at a time). */
  const [mic, setMic] = useState<number | null>(null);
  const n = READING_STEPS.findIndex((s) => s.id === step.id);
  const next = READING_STEPS[n + 1];
  const back = `/${locale}/read/`;
  const title = tx(step.title, locale);
  const heading = `${r.step} ${n + 1} · ${title}`;
  // Explanations often start with an Arabic example, so the direction comes from the page language, not the first letter.
  const textDir = dir(locale);

  const nextLink = next ? (
    <Link href={`/${locale}/read/${next.id}/`} className="btn primary">
      {r.nextStep}: {tx(next.title, locale)}
    </Link>
  ) : (
    <Link href={`/${locale}/stories/`} className="btn primary">
      {d.stories}
    </Link>
  );

  if (quiz) {
    return (
      <div data-marks>
        <Quiz
          locale={locale}
          title={heading}
          build={(rand) => readingQuizSteps(step, locale, rand)}
          onFinish={(score, correct) => completePractice(readingProgressId(step.id), score, correct)}
          backHref={back}
          backLabel={r.allSteps}
          end={() => <div className="actions">{nextLink}</div>}
        />
      </div>
    );
  }

  const best = progress?.lessons[readingProgressId(step.id)]?.best;
  return (
    <div className="topic reading-step" data-marks>
      <p className="eyebrow">
        <Link href={back}>{r.reading}</Link>
      </p>
      <h1>{heading}</h1>
      <p className="muted">
        {tx(step.goal, locale)}
        {best !== undefined && ` · ${p.bestScore}: ${best}%`}
      </p>
      <section className="card rule-card">
        <h2>{r.howToRead}</h2>
        <ul className="rule-list">
          {step.explain.map((x, i) => (
            <li key={i}>
              <bdi dir={textDir}>{isolateArabic(tx(x, locale))}</bdi>
            </li>
          ))}
        </ul>
      </section>
      <section className="card">
        <h2>{r.readAndListen}</h2>
        <p className="muted small">{r.readAndListenHint}</p>
        <ol className="read-list">
          {step.items.map((x, i) => (
            <li key={i}>
              <div className="read-item-ar">
                <span className="ar" lang="ar" dir="rtl">
                  {x.ar}
                </span>
                <AudioButton id={readingAudioId(step, i)} text={x.spoken ?? x.ar} label={d.play} />
                {canCheckSpeech(x) && (
                  <button
                    type="button"
                    className={`audio-btn mic-toggle ${mic === i ? 'playing' : ''}`}
                    aria-label={r.sayIt}
                    title={r.sayIt}
                    aria-expanded={mic === i}
                    onClick={() => setMic(mic === i ? null : i)}
                  >
                    🎤
                  </button>
                )}
              </div>
              <div className="read-item-why">
                <span className="latin">{x.latin}</span>
                {x.vowelled && (
                  <span className="read-parts" title={r.withMarks}>
                    <span className="read-part" lang="ar" dir="rtl">
                      {x.vowelled}
                    </span>
                  </span>
                )}
                {x.parts && (
                  <span className="read-parts" lang="ar" dir="rtl" aria-label={r.syllables}>
                    {x.parts.map((s, j) => (
                      <span key={j} className="read-part">
                        {s}
                      </span>
                    ))}
                  </span>
                )}
                {x.note && (
                  <bdi className="small read-note" dir={textDir}>
                    {isolateArabic(tx(x.note, locale))}
                  </bdi>
                )}
                {x.meaning && <span className="gloss small">{tx(x.meaning, gl)}</span>}
              </div>
              {mic === i && (
                <div className="read-mic">
                  <PronounceCheck target={x.vowelled ?? x.ar} locale={locale} />
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>
      <div className="actions">
        {step.more && (
          <Link href={`/${locale}/${step.more.path}/`} className="btn secondary">
            {tx(step.more.label, locale)}
          </Link>
        )}
        <button className="btn primary" onClick={() => setQuiz(true)}>
          {p.startExercises}
        </button>
      </div>
    </div>
  );
}
