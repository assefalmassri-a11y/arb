'use client';
import { useState } from 'react';
import Link from 'next/link';
import { tx, glossLocale, type Locale } from '@/lib/i18n';
import { tp } from '@/lib/i18n-practice';
import { verbHeadword, verbProgressId, verbHeadAudioId, type Verb } from '@/lib/verbs';
import { t } from '@/lib/i18n';
import AudioButton from './AudioButton';
import { verbSteps } from '@/lib/quiz';
import { completePractice, useProgress } from '@/lib/progress';
import VerbTable from './VerbTable';
import Quiz from './Quiz';

/** A verb's conjugation table, then a 10-question drill on it. */
export default function VerbPage({ verb, locale }: { verb: Verb; locale: Locale }) {
  const p = tp(locale);
  const progress = useProgress();
  const [quiz, setQuiz] = useState(false);
  const back = `/${locale}/verbs/`;
  const head = verbHeadword(verb);
  const title = `${head.past.ar} / ${head.present.ar}`;
  if (quiz) {
    return (
      <Quiz
        locale={locale}
        title={title}
        build={(rand) => verbSteps([verb], locale, rand)}
        onFinish={(score, correct) => completePractice(verbProgressId(verb.id), score, correct)}
        backHref={back}
        backLabel={p.verbs}
      />
    );
  }
  const best = progress?.lessons[verbProgressId(verb.id)]?.best;
  return (
    <div className="topic">
      <p className="eyebrow">
        <Link href={back}>{p.verbs}</Link>
      </p>
      <div className="word-line">
        <h1 className="ar" lang="ar" dir="rtl">
          {title}
        </h1>
        <AudioButton id={verbHeadAudioId(verb.id)} text={`${head.past.ar}، ${head.present.ar}`} label={t(locale).play} big />
      </div>
      <p className="muted">
        {head.past.latin} / {head.present.latin} · {tx(verb, glossLocale(locale))}
        {best !== undefined && ` · ${p.bestScore}: ${best}%`}
      </p>
      <VerbTable verb={verb} locale={locale} showLatin={progress?.prefs.showLatin ?? true} />
      <div className="actions">
        <button className="btn primary" onClick={() => setQuiz(true)}>
          {p.startExercises}
        </button>
      </div>
    </div>
  );
}
