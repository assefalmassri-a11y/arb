'use client';
import { useEffect, useState } from 'react';
import { t, tx, type Locale } from '@/lib/i18n';
import { ALPHABET } from '@/lib/alphabet';
import { checkDrawing, letterAt, writeId, type Mode, type Problem, type Result, type Stroke } from '@/lib/tracing';
import { completeWriting, useProgress, WRITE_MEMORY, WRITE_TRACED } from '@/lib/progress';
import AudioButton from './AudioButton';
import TracePad from './TracePad';

const PROBLEM_KEY: Record<Problem, 'writeEmpty' | 'writeMissing' | 'writeDots' | 'writeOutside' | 'writeExtra'> = {
  empty: 'writeEmpty',
  missing: 'writeMissing',
  dots: 'writeDots',
  outside: 'writeOutside',
  extra: 'writeExtra',
};

/**
 * Letter writing practice: pick a letter, trace it over a faint guide, then
 * write it from memory. The drawing is checked against the letter's shape.
 * Opens on ?l=<n> (1–28) when linked from the alphabet page.
 */
export default function WritePractice({ locale }: { locale: Locale }) {
  const d = t(locale);
  const p = useProgress();
  const [idx, setIdx] = useState(0);
  const [mode, setMode] = useState<Mode>('trace');
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [result, setResult] = useState<Result | null>(null);
  const [peek, setPeek] = useState(false);
  const [earned, setEarned] = useState(0);

  useEffect(() => {
    const n = Number(new URLSearchParams(window.location.search).get('l'));
    if (n >= 1 && n <= ALPHABET.length) setIdx(n - 1);
  }, []);

  const letter = letterAt(idx);
  const id = writeId(letter);
  const best = p?.lessons[id]?.best ?? 0;

  function reset() {
    setStrokes([]);
    setResult(null);
    setPeek(false);
    setEarned(0);
  }
  function go(i: number) {
    setIdx((i + ALPHABET.length) % ALPHABET.length);
    reset();
    const url = new URL(window.location.href);
    url.searchParams.set('l', String(((i + ALPHABET.length) % ALPHABET.length) + 1));
    window.history.replaceState(null, '', url);
  }
  function switchMode(m: Mode) {
    setMode(m);
    reset();
  }
  function check() {
    const r = checkDrawing(letter.char, strokes, mode);
    setResult(r);
    if (mode === 'memory' && r.problem !== 'empty') setPeek(true);
    if (r.ok) setEarned(completeWriting(id, mode === 'memory'));
  }

  const showGuide = mode === 'trace' || peek;
  const audioId = `letter-${letter.nameLatin.replace(/ʾ$/, '')}`;

  return (
    <>
      <div className="write-picker" role="list">
        {ALPHABET.map((l, i) => {
          const b = p?.lessons[writeId(l)]?.best ?? 0;
          const cls = b >= WRITE_MEMORY ? 'memory' : b >= WRITE_TRACED ? 'traced' : '';
          return (
            <button
              key={l.char}
              type="button"
              role="listitem"
              className={`write-chip ar ${cls} ${i === idx ? 'current' : ''}`}
              lang="ar"
              aria-current={i === idx}
              title={l.nameLatin}
              onClick={() => go(i)}
            >
              {l.char}
            </button>
          );
        })}
      </div>

      <section className="card write-card">
        <div className="write-head">
          <span className={`ar letter-big ${mode === 'memory' && !peek ? 'hidden-letter' : ''}`} lang="ar" aria-hidden={mode === 'memory' && !peek}>
            {mode === 'memory' && !peek ? '؟' : letter.char}
          </span>
          <span>
            <strong>{letter.nameLatin}</strong> <span className="ar" lang="ar">{letter.name}</span>{' '}
            <AudioButton id={audioId} text={letter.name} label={d.play} />
            <br />
            <span className="sound">{letter.sound}</span> <span className="small muted">· {tx(letter.hint, locale)}</span>
          </span>
        </div>

        <div className="seg" role="group">
          <button type="button" className={mode === 'trace' ? 'on' : ''} aria-pressed={mode === 'trace'} onClick={() => switchMode('trace')}>
            ✍️ {d.traceMode}
          </button>
          <button type="button" className={mode === 'memory' ? 'on' : ''} aria-pressed={mode === 'memory'} onClick={() => switchMode('memory')}>
            🧠 {d.memoryMode}
          </button>
        </div>
        <p className="muted small">{mode === 'trace' ? d.writeHintTrace : d.writeHintMemory}</p>

        <TracePad
          char={letter.char}
          guide={showGuide}
          strokes={strokes}
          label={d.drawArea}
          onStroke={(s) => {
            setStrokes((prev) => [...prev, s]);
            setResult(null);
          }}
        />

        <div className="write-tools">
          <button type="button" className="btn secondary" disabled={!strokes.length} onClick={() => { setStrokes(strokes.slice(0, -1)); setResult(null); }}>
            ↶ {d.undo}
          </button>
          <button type="button" className="btn secondary" disabled={!strokes.length} onClick={reset}>
            {d.clear}
          </button>
          {mode === 'memory' && !peek && (
            <button type="button" className="linklike" onClick={() => setPeek(true)}>
              {d.showLetter}
            </button>
          )}
          <button type="button" className="btn primary" onClick={check}>
            {d.check}
          </button>
        </div>

        {result && (
          <div className={`feedback ${result.ok ? 'ok' : 'bad'}`} role="status">
            {result.ok ? (
              <>
                <strong>
                  {d.correct} <span className="stars" aria-label={`${result.stars}/3`}>{'★'.repeat(result.stars)}{'☆'.repeat(3 - result.stars)}</span>
                </strong>
                {earned > 0 && <span className="xp-earned"> +{earned} {d.xp}</span>}
                <div className="write-next">
                  {mode === 'trace' && (
                    <button type="button" className="btn secondary" onClick={() => switchMode('memory')}>
                      🧠 {d.memoryMode}
                    </button>
                  )}
                  <button type="button" className="btn primary" onClick={() => go(idx + 1)}>
                    {d.nextLetter} →
                  </button>
                </div>
              </>
            ) : (
              <>
                <span>{d[PROBLEM_KEY[result.problem ?? 'missing']]}</span>{' '}
                {result.problem !== 'empty' && (
                  <button type="button" className="btn secondary" onClick={reset}>
                    {d.retry}
                  </button>
                )}
              </>
            )}
          </div>
        )}

        <div className="write-status small muted">
          {best >= WRITE_MEMORY ? `✓ ${d.writeMemorized}` : best >= WRITE_TRACED ? `✓ ${d.writeTraced}` : ' '}
        </div>
      </section>

      <nav className="write-nav">
        <button type="button" className="btn secondary" onClick={() => go(idx - 1)}>
          {d.prevLetter}
        </button>
        <button type="button" className="btn secondary" onClick={() => go(idx + 1)}>
          {d.nextLetter}
        </button>
      </nav>
    </>
  );
}
