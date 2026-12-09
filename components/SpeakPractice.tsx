'use client';
import { useEffect, useRef, useState } from 'react';
import { t, tx, glossLocale, type Locale } from '@/lib/i18n';
import type { Word } from '@/lib/lessons';
import { canPlay, spokenText } from '@/lib/audio';
import AudioButton from './AudioButton';
import PronounceCheck from './PronounceCheck';

/**
 * Speaking practice: record yourself saying the word, then play your voice
 * next to the recording (or device voice), and/or let the browser check the
 * pronunciation. Practice only, so it never changes the lesson score.
 */
export default function SpeakPractice({ word, locale, showLatin, onDone }: { word: Word; locale: Locale; showLatin: boolean; onDone: () => void }) {
  const d = t(locale);
  const [state, setState] = useState<'idle' | 'recording' | 'done' | 'blocked'>('idle');
  const [checked, setChecked] = useState(false);
  const [mine, setMine] = useState<string | null>(null);
  const rec = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const supported = typeof window !== 'undefined' && 'MediaRecorder' in window && !!navigator.mediaDevices?.getUserMedia;

  useEffect(
    () => () => {
      stream.current?.getTracks().forEach((tr) => tr.stop());
      if (mine) URL.revokeObjectURL(mine);
    },
    [mine],
  );

  async function start() {
    try {
      stream.current ??= await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      setState('blocked');
      return;
    }
    const r = new MediaRecorder(stream.current);
    const chunks: Blob[] = [];
    r.ondataavailable = (e) => chunks.push(e.data);
    r.onstop = () => {
      const url = URL.createObjectURL(new Blob(chunks, { type: r.mimeType }));
      setMine(url);
      setState('done');
      new Audio(url).play().catch(() => {});
    };
    rec.current = r;
    r.start();
    setState('recording');
  }

  /** Speech recognition needs the mic: finish any recording and release it first. */
  function releaseMic() {
    if (rec.current) stop();
    stream.current?.getTracks().forEach((tr) => tr.stop());
    stream.current = null;
  }

  function stop() {
    rec.current?.stop();
    rec.current = null;
  }

  return (
    <div className="question speak">
      <p className="eyebrow">{d.speakPrompt}</p>
      <div className="word-line">
        <div className="ar big" lang="ar" dir="rtl">{word.ar}</div>
        <AudioButton id={word.id} text={spokenText(word)} label={d.nativeVoice} big />
      </div>
      {showLatin && <div className="latin">{word.latin}</div>}
      <div className="gloss">{tx(word, glossLocale(locale))}</div>

      {!supported || state === 'blocked' ? (
        <p className="note small">{d.micBlocked}</p>
      ) : (
        <div className="speak-actions">
          <button className={`btn ${state === 'recording' ? 'danger' : 'primary'} mic`} onClick={state === 'recording' ? stop : start}>
            {state === 'recording' ? `■ ${d.stop}` : state === 'done' ? `🎙 ${d.recordAgain}` : `🎙 ${d.recordYourself}`}
          </button>
          {mine && (
            <button className="btn secondary" onClick={() => new Audio(mine).play().catch(() => {})}>
              ▶ {d.yourVoice}
            </button>
          )}
        </div>
      )}
      <PronounceCheck target={word.ar} locale={locale} beforeListen={releaseMic} onResult={() => setChecked(true)} />
      {state === 'done' && <p className="muted small">{canPlay(word.id) ? d.speakCompare : d.speakSelf}</p>}

      <div className="actions">
        <button className={`btn ${state === 'done' || checked ? 'primary' : 'secondary'}`} onClick={onDone}>
          {state === 'done' || checked ? d.next : d.skip}
        </button>
      </div>
    </div>
  );
}
