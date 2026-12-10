'use client';
import { useState } from 'react';
import Link from 'next/link';
import { t, tx, glossLocale, type Locale } from '@/lib/i18n';
import { tp } from '@/lib/i18n-practice';
import { topicExamples, topicProgressId, exampleAudioId, type Topic } from '@/lib/grammar';
import { topicSteps } from '@/lib/quiz';
import { completePractice, useProgress } from '@/lib/progress';
import AudioButton from './AudioButton';
import Quiz from './Quiz';
import GuideSteps from './GuideSteps';

/** A grammar or numbers topic: step-by-step explanation, summary, examples with audio, then exercises. */
export default function GrammarTopic({ topic, locale }: { topic: Topic; locale: Locale }) {
  const d = t(locale);
  const p = tp(locale);
  const gl = glossLocale(locale);
  const progress = useProgress();
  const showLatin = progress?.prefs.showLatin ?? true;
  const [quiz, setQuiz] = useState(false);
  const back = `/${locale}/practice/`;
  const title = tx(topic.title, locale);

  if (quiz) {
    return (
      <Quiz
        locale={locale}
        title={title}
        build={(rand) => topicSteps(topic, locale, rand)}
        onFinish={(score, correct) => completePractice(topicProgressId(topic.id), score, correct)}
        backHref={back}
        backLabel={p.backToPractice}
      />
    );
  }

  const examples = topicExamples(topic);
  const best = progress?.lessons[topicProgressId(topic.id)]?.best;
  return (
    <div className="topic">
      <p className="eyebrow">
        <Link href={back}>{p.practice}</Link>
      </p>
      <h1>{title}</h1>
      <p className="muted">
        {tx(topic.objective, locale)}
        {best !== undefined && ` · ${p.bestScore}: ${best}%`}
      </p>
      <GuideSteps id={topic.id} title={p.stepByStep} locale={locale} />
      <section className="card rule-card">
        <h2>{p.summary}</h2>
        <ul className="rule-list">
          {topic.rules.map((r, i) => (
            <li key={i}>
              <bdi dir="auto">{tx(r, locale)}</bdi>
            </li>
          ))}
        </ul>
      </section>
      <section className="card">
        <h2>{p.examples}</h2>
        <ul className="example-list">
          {examples.map((e, i) => (
            <li key={i}>
              <span className="ar" lang="ar" dir="rtl">
                {e.ar}
              </span>
              <AudioButton id={exampleAudioId(topic.id, i)} text={e.ar} label={d.play} />
              <span className="example-meta">
                {showLatin && <span className="latin small">{e.latin}</span>}
                <span className="gloss small">{tx(e, gl)}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
      <div className="actions">
        <button className="btn primary" onClick={() => setQuiz(true)}>
          {p.startExercises}
        </button>
      </div>
    </div>
  );
}
