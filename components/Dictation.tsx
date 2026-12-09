'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { t, tx, glossLocale, type Locale } from '@/lib/i18n';
import { tp } from '@/lib/i18n-practice';
import type { Word } from '@/lib/lessons';
import { rng } from '@/lib/exercises';
import { dictationWords, checkSpelling } from '@/lib/dictation';
import { hasDeviceVoice, hasRecording, playAudio, spokenText } from '@/lib/audio';
import { completePractice, loadProgress, recordAnswer } from '@/lib/progress';
import AudioButton from './AudioButton';
import ArabicKeyboard from './ArabicKeyboard';
import Stats from './Stats';

/** Hear a word and write it with the on-screen (or a real) Arabic keyboard. */
export default function Dictation({ locale }: { locale: Locale }) {
  const d = t(locale);
  const p = tp(locale);
  const gl = glossLocale(locale);
  const [round, setRound] = useState(0);
  const [words, setWords] = useState<Word[] | null>(null);
  const [voice, setVoice] = useState(true);
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState('');
  const [result, setResult] = useState<'exact' | 'close' | 'wrong' | null>(null);
  const [right, setRight] = useState(0);
  const [done, setDone] = useState<{ score: number; earned: number } | null>(null);

  useEffect(() => {
    // Give the device a moment to load its voices before choosing words.
    const id = setTimeout(() => {
      const v = hasDeviceVoice();
      setVoice(v);
      setWords(dictationWords(loadProgress(), (w) => hasRecording(w) || v, rng(Date.now())));
      setIdx(0);
      setRight(0);
      setDone(null);
      setText('');
      setResult(null);
    }, 300);
    return () => clearTimeout(id);
  }, [round]);

  const word = words?.[idx];
  useEffect(() => {
    if (word && !result) playAudio(word.id, spokenText(word)).catch(() => {});
    // Play once when a new word appears.
  }, [word]);

  if (!words) return null;
  if (done) {
    return (
      <div className="lesson done-screen">
        <p className="eyebrow">{p.dictation}</p>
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
  if (!word) return <p className="card">{p.dictationNoVoice}</p>;

  const check = () => {
    if (!text.trim() || result) return;
    const r = checkSpelling(text, word.ar);
    setResult(r);
    recordAnswer(word.id, r !== 'wrong');
    if (r !== 'wrong') setRight((n) => n + 1);
  };
  const next = () => {
    if (idx + 1 < words.length) {
      setIdx(idx + 1);
      setText('');
      setResult(null);
    } else {
      const score = Math.round((right / words.length) * 100);
      setDone({ score, earned: completePractice('dictation', score, right) });
    }
  };

  return (
    <div className="lesson dictation">
      {!voice && <p className="muted small">{p.dictationNoVoice}</p>}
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
      <div className="question">
        <p className="eyebrow">{p.typeHere}</p>
        <div className="listen-prompt">
          <AudioButton id={word.id} text={spokenText(word)} label={p.playAgain} big />
        </div>
        <input
          className={`dictation-input ar ${result ?? ''}`}
          lang="ar"
          dir="rtl"
          inputMode="none"
          autoComplete="off"
          spellCheck={false}
          aria-label={p.typeHere}
          value={text}
          readOnly={!!result}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') (result ? next : check)();
          }}
        />
        <ArabicKeyboard
          disabled={!!result}
          onKey={(k) => setText((s) => s + k)}
          onDelete={() => setText((s) => s.slice(0, -1))}
          onClear={() => setText('')}
          labels={{ space: p.space, del: p.deleteKey, clear: p.clearAll }}
        />
        {!result ? (
          <div className="actions">
            <button className="btn primary" disabled={!text.trim()} onClick={check}>
              {p.checkAnswer}
            </button>
          </div>
        ) : (
          <div className={`feedback ${result === 'wrong' ? 'bad' : 'ok'}`} role="status">
            <span className="dictation-answer">
              <span>{result === 'wrong' ? d.wrong : d.correct}</span>
              <strong className="ar" lang="ar" dir="rtl">
                {word.ar}
              </strong>
              <bdi className="small">
                {word.latin} · {tx(word, gl)}
              </bdi>
            </span>
            <button className="btn primary" autoFocus onClick={next}>
              {d.next}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
