'use client';
import { useEffect, useState } from 'react';
import { t, type Locale } from '@/lib/i18n';
import type { Step } from '@/lib/exercises';
import { playAudio, spokenText } from '@/lib/audio';
import AudioButton from './AudioButton';

type ChoiceStep = Extract<Step, { type: 'choice' }>;

export default function ChoiceQuestion({
  step,
  locale,
  showLatin,
  onDone,
}: {
  step: ChoiceStep;
  locale: Locale;
  showLatin: boolean;
  onDone: (correct: boolean) => void;
}) {
  const d = t(locale);
  const [picked, setPicked] = useState<string | null>(null);
  const answered = picked !== null;
  const correct = picked === step.answer;
  const answerLabel = step.choices.find((c) => c.id === step.answer)?.label;
  const listening = step.prompt === 'listenPick';
  useEffect(() => {
    if (listening) playAudio(step.word.id, spokenText(step.word)).catch(() => {});
  }, [listening, step.word]);
  return (
    <div className="question">
      <p className="eyebrow">{step.promptText ?? d[step.prompt]}</p>
      {listening ? (
        <div className="listen-prompt">
          <AudioButton id={step.word.id} text={spokenText(step.word)} label={d.play} big />
          {answered && (
            <div className="ar big" lang="ar" dir="rtl">
              {step.word.ar}
            </div>
          )}
        </div>
      ) : (
        <div className={step.showArabic ? 'ar big' : 'prompt'} lang={step.showArabic ? 'ar' : undefined} dir={step.showArabic ? 'rtl' : undefined}>
          {step.show}
        </div>
      )}
      {step.showArabic && showLatin && step.prompt === 'whatMeans' && step.word.latin && <div className="latin">{step.word.latin}</div>}
      <div className="choices" role="radiogroup">
        {step.choices.map((c, i) => {
          const state = !answered ? '' : c.id === step.answer ? 'right' : c.id === picked ? 'wrong' : 'dim';
          return (
            <button
              key={c.id}
              role="radio"
              aria-checked={picked === c.id}
              disabled={answered}
              className={`choice ${state} ${c.arabic ? 'ar' : ''}`}
              lang={c.arabic ? 'ar' : undefined}
              dir={c.arabic ? 'rtl' : undefined}
              onClick={() => setPicked(c.id)}
            >
              <span className="key" aria-hidden>{i + 1}</span>
              <bdi dir="auto">{c.label}</bdi>
              {state === 'right' && <span className="mark" aria-label={d.correct}> ✓</span>}
              {state === 'wrong' && <span className="mark"> ✗</span>}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className={`feedback ${correct ? 'ok' : 'bad'}`} role="status">
          <span>
            {correct ? d.correct : (
              <>
                {d.wrong} <strong lang={step.choices[0].arabic ? 'ar' : undefined}>{answerLabel}</strong>
              </>
            )}
          </span>
          <button className="btn primary" autoFocus onClick={() => onDone(correct)}>
            {d.next}
          </button>
        </div>
      )}
    </div>
  );
}
