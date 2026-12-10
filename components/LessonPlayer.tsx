'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { t, tx, glossLocale, type Locale } from '@/lib/i18n';
import { lessonById, ALL_WORDS, LESSONS } from '@/lib/lessons';
import { MARKS_LESSON_ID } from '@/lib/marks';
import { buildSteps, type Step } from '@/lib/exercises';
import Stats from './Stats';
import AudioButton from './AudioButton';
import ReportButton from './ReportButton';
import SpeakPractice from './SpeakPractice';
import { lineAudioId } from '@/lib/audio';
import { completeLesson, setPrefs, useProgress } from '@/lib/progress';
import WordCard from './WordCard';
import ChoiceQuestion from './ChoiceQuestion';
import MatchQuestion from './MatchQuestion';
import LessonOverview from './LessonOverview';

export default function LessonPlayer({ locale, lessonId }: { locale: Locale; lessonId: string }) {
  const d = t(locale);
  const gl = glossLocale(locale);
  const lesson = lessonById(lessonId)!;
  // The vowel-marks lesson always shows the marks, whatever the marks mode (lib/marks.ts).
  const teachesMarks = lesson.id === MARKS_LESSON_ID;
  const progress = useProgress();
  const showLatin = progress?.prefs.showLatin ?? true;
  const showGloss = progress?.prefs.showGloss ?? true;

  const [attempt, setAttempt] = useState(0);
  const [seed, setSeed] = useState(0);
  const [queue, setQueue] = useState<Step[]>([]);
  const [idx, setIdx] = useState(0);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [firstTry, setFirstTry] = useState({ right: 0, total: 0 });
  const [requeued, setRequeued] = useState<Set<Step>>(new Set());
  const [finished, setFinished] = useState(false);
  const [earned, setEarned] = useState(0);
  // The whole lesson is shown on one page first; exercises start after it.
  const [started, setStarted] = useState(false);

  // Build steps on the client only so the random order doesn't break hydration.
  useEffect(() => {
    const s = Date.now();
    setSeed(s);
    // Phrase lessons show every word and the dialogue on the overview page, so
    // those one-at-a-time steps are skipped. Letter cards (with positions) stay.
    const all = buildSteps(lesson, gl, s);
    setQueue(lesson.kind === 'phrases' ? all.filter((x) => x.type !== 'learn' && x.type !== 'dialogue') : all);
    setIdx(0);
    setResults({});
    setFirstTry({ right: 0, total: 0 });
    setRequeued(new Set());
    setFinished(false);
  }, [lesson, gl, attempt]);

  const step = queue[idx];
  const score = firstTry.total ? Math.round((firstTry.right / firstTry.total) * 100) : 100;

  function advance() {
    if (idx + 1 >= queue.length) {
      setEarned(completeLesson(lesson.id, score, results));
      setFinished(true);
    } else setIdx(idx + 1);
  }

  function answer(s: Step, correct: boolean) {
    const isRetry = requeued.has(s);
    const ft = isRetry ? firstTry : { right: firstTry.right + (correct ? 1 : 0), total: firstTry.total + 1 };
    const ids = s.type === 'match' ? s.words.map((w) => w.id) : s.type === 'choice' ? [s.word.id] : [];
    const res = { ...results };
    // A word stays "missed" for this attempt once it was answered wrong.
    for (const id of ids) if (ALL_WORDS[id]) res[id] = (res[id] ?? true) && correct;
    let q = queue;
    // A missed question comes back once at the end of the lesson.
    if (!correct && !isRetry && s.type === 'choice') {
      setRequeued((r) => new Set(r).add(s));
      q = [...queue, s];
      setQueue(q);
    }
    setFirstTry(ft);
    setResults(res);
    if (idx + 1 >= q.length) {
      setEarned(completeLesson(lesson.id, ft.total ? Math.round((ft.right / ft.total) * 100) : 100, res));
      setFinished(true);
    } else setIdx(idx + 1);
  }

  const nextLesson = LESSONS[LESSONS.findIndex((l) => l.id === lesson.id) + 1];

  if (finished) {
    return (
      <div className="lesson done-screen" data-marks={teachesMarks || undefined}>
        <p className="eyebrow">{tx(lesson.title, locale)}</p>
        <h1>{d.lessonDone} 🎉</h1>
        <p className="score">
          {d.score}: <strong>{score}%</strong>
        </p>
        {earned > 0 && <p className="xp-earned">+{earned} {d.xp}</p>}
        <Stats locale={locale} />
        <div className="hero-actions">
          {nextLesson && (
            <Link className="btn primary" href={`/${locale}/lesson/${nextLesson.id}/`}>
              {d.next}: {tx(nextLesson.title, locale)}
            </Link>
          )}
          <button className="btn secondary" onClick={() => setAttempt((a) => a + 1)}>
            {d.retry}
          </button>
          <Link className="btn secondary" href={`/${locale}/learn/`}>
            {d.backToPath}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="lesson" data-marks={teachesMarks || undefined}>
      <div className="lesson-top">
        <Link href={`/${locale}/learn/`} className="close" aria-label={d.backToPath}>
          ✕
        </Link>
        <div className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={queue.length} aria-valuenow={idx}>
          <span style={{ width: `${queue.length ? (idx / queue.length) * 100 : 0}%` }} />
        </div>
        <span className="small muted">
          {Math.min(idx + 1, queue.length)}/{queue.length}
        </span>
      </div>
      <h1 className="lesson-title">
        {d.lesson} {lesson.number}: {tx(lesson.title, locale)}
      </h1>
      {idx === 0 && <p className="muted">{tx(lesson.objective, locale)}</p>}

      <div className="toggles small">
        <label>
          <input type="checkbox" checked={showLatin} onChange={(e) => setPrefs({ showLatin: e.target.checked })} /> {d.showLatin}
        </label>
        <label>
          <input type="checkbox" checked={showGloss} onChange={(e) => setPrefs({ showGloss: e.target.checked })} /> {d.showGloss}
        </label>
      </div>

      {!started && (
        <LessonOverview lesson={lesson} locale={locale} showLatin={showLatin} showGloss={showGloss} onStart={() => {
            setStarted(true);
            window.scrollTo(0, 0);
          }} />
      )}
      {started && step?.type === 'learn' && (
        <>
          <WordCard word={step.word} locale={locale} showLatin={showLatin} showGloss={showGloss} />
          <div className="actions">
            <button className="btn primary" autoFocus onClick={advance}>
              {d.next}
            </button>
          </div>
        </>
      )}
      {started && step?.type === 'dialogue' && lesson.dialogue && (
        <>
          <div className="dialogue">
            <p className="eyebrow">{d.dialogue}</p>
            {lesson.dialogue.map((line, i) => (
              <div key={i} className={`bubble ${line.speaker === 'A' ? 'a' : 'b'}`}>
                <div className="ar" lang="ar" dir="rtl">
                  {line.ar} <AudioButton id={lineAudioId(lesson.id, i)} text={line.ar} label={d.play} />{' '}
                  <ReportButton itemId={lineAudioId(lesson.id, i)} locale={locale} />
                </div>
                {showLatin && <div className="latin small">{line.latin}</div>}
                {showGloss && <div className="gloss small">{tx(line, gl)}</div>}
              </div>
            ))}
          </div>
          <div className="actions">
            <button className="btn primary" autoFocus onClick={advance}>
              {d.next}
            </button>
          </div>
        </>
      )}
      {started && step?.type === 'choice' && (
        <ChoiceQuestion key={`${seed}-${idx}`} step={step} locale={locale} showLatin={showLatin} onDone={(c) => answer(step, c)} />
      )}
      {started && step?.type === 'speak' && (
        <SpeakPractice key={`${seed}-${idx}`} word={step.word} locale={locale} showLatin={showLatin} onDone={advance} />
      )}
      {started && step?.type === 'match' && (
        <MatchQuestion key={`${seed}-${idx}`} words={step.words} locale={locale} seed={seed + idx} onDone={(c) => answer(step, c)} />
      )}
    </div>
  );
}
