'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { t, tx, glossLocale, type Locale } from '@/lib/i18n';
import { tp } from '@/lib/i18n-practice';
import type { Word } from '@/lib/lessons';
import { rng } from '@/lib/exercises';
import { pronounceWords, type Verdict } from '@/lib/pronounce';
import { spokenText } from '@/lib/audio';
import { completePractice, loadProgress, recordAnswer } from '@/lib/progress';
import AudioButton from './AudioButton';
import PronounceCheck from './PronounceCheck';
import Stats from './Stats';

/**
 * Pronunciation drill: listen to a word, say it, and the browser checks it.
 * A word counts as right once it is heard clearly. A miss is not added to
 * "My mistakes", because speech recognition can fail for reasons that are
 * not the learner's (noise, accent of the recogniser).
 */
export default function PronounceDrill({ locale }: { locale: Locale }) {
  const d = t(locale);
  const p = tp(locale);
  const gl = glossLocale(locale);
  const [round, setRound] = useState(0);
  const [words, setWords] = useState<Word[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [best, setBest] = useState<Verdict | null>(null);
  const [right, setRight] = useState(0);
  const [done, setDone] = useState<{ score: number; earned: number } | null>(null);

  useEffect(() => {
    setWords(pronounceWords(loadProgress(), rng(Date.now())));
    setIdx(0);
    setRight(0);
    setBest(null);
    setDone(null);
  }, [round]);

  if (!words) return null;
  if (done) {
    return (
      <div className="lesson done-screen">
        <p className="eyebrow">{p.pronounce}</p>
        <h1>{p.practiceDone} 🎉</h1>
        <p className="score">
          {d.score}: <strong>{done.score}%</strong>
        </p>
        <p className="xp-earned">
          +{done.earned} {d.xp}
        </p>
        <Stats locale={locale} />
        <div className="hero-actions">
          <button className="btn primary" onClick={() => setRound((r) => r + 1)}>
            {p.practiceAgain}
          </button>
          <Link className="btn secondary" href={`/${locale}/practice/`}>
            {p.backToPractice}
          </Link>
        </div>
      </div>
    );
  }
  const word = words[idx];
  if (!word) return null;

  const next = () => {
    const ok = best === 'good';
    if (ok) recordAnswer(word.id, true);
    const total = right + (ok ? 1 : 0);
    setRight(total);
    setBest(null);
    if (idx + 1 < words.length) setIdx(idx + 1);
    else {
      const score = Math.round((total / words.length) * 100);
      setDone({ score, earned: completePractice('pronounce', score, total) });
    }
  };

  return (
    <div className="lesson pronounce">
      <div className="lesson-top">
        <Link href={`/${locale}/practice/`} className="close" aria-label={p.backToPractice}>
          ✕
        </Link>
        <div className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={words.length} aria-valuenow={idx}>
          <span style={{ width: `${(idx / words.length) * 100}%` }} />
        </div>
        <span className="small muted">
          {idx + 1}/{words.length}
        </span>
      </div>
      <div className="question speak">
        <p className="eyebrow">{d.speakPrompt}</p>
        <div className="word-line">
          <div className="ar big" lang="ar" dir="rtl">
            {word.ar}
          </div>
          <AudioButton id={word.id} text={spokenText(word)} label={d.nativeVoice} big />
        </div>
        <div className="latin">{word.latin}</div>
        <div className="gloss">{tx(word, gl)}</div>
        <PronounceCheck
          key={word.id}
          target={word.ar}
          locale={locale}
          onResult={(r) => setBest((b) => (b === 'good' ? b : r.verdict))}
        />
        <div className="actions">
          <button className={`btn ${best === 'good' ? 'primary' : 'secondary'}`} onClick={next}>
            {best ? d.next : d.skip}
          </button>
        </div>
      </div>
    </div>
  );
}
