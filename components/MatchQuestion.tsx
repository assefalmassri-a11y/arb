'use client';
import { useMemo, useState } from 'react';
import { t, tx, glossLocale, type Locale } from '@/lib/i18n';
import type { Word } from '@/lib/lessons';
import { rng, shuffle } from '@/lib/exercises';

/** Tap an Arabic item, then its meaning. Mistakes are counted but the round always finishes. */
export default function MatchQuestion({
  words,
  locale,
  seed,
  onDone,
}: {
  words: Word[];
  locale: Locale;
  seed: number;
  onDone: (correct: boolean) => void;
}) {
  const d = t(locale);
  const gl = glossLocale(locale);
  const right = useMemo(() => shuffle(words, rng(seed)), [words, seed]);
  const [sel, setSel] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [miss, setMiss] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const done = matched.length === words.length;
  const label = (w: Word) => (w.letter ? w.latin : tx(w, gl));

  function pickRight(id: string) {
    if (!sel) return;
    if (id === sel) {
      setMatched((m) => [...m, id]);
      setSel(null);
    } else {
      setMistakes((x) => x + 1);
      setMiss(id);
      setTimeout(() => setMiss(null), 500);
    }
  }

  return (
    <div className="question">
      <p className="eyebrow">{d.matchPairs}</p>
      <div className="match">
        <div className="match-col">
          {words.map((w) => (
            <button
              key={w.id}
              className={`choice ar ${sel === w.id ? 'selected' : ''} ${matched.includes(w.id) ? 'right dim' : ''}`}
              lang="ar"
              dir="rtl"
              disabled={matched.includes(w.id)}
              onClick={() => setSel(w.id)}
            >
              {w.ar}
            </button>
          ))}
        </div>
        <div className="match-col">
          {right.map((w) => (
            <button
              key={w.id}
              className={`choice ${matched.includes(w.id) ? 'right dim' : ''} ${miss === w.id ? 'wrong' : ''}`}
              disabled={matched.includes(w.id) || !sel}
              onClick={() => pickRight(w.id)}
            >
              {label(w)}
            </button>
          ))}
        </div>
      </div>
      {done && (
        <div className={`feedback ${mistakes === 0 ? 'ok' : 'bad'}`} role="status">
          <span>{mistakes === 0 ? d.correct : `${d.correct} (${mistakes} ✗)`}</span>
          <button className="btn primary" autoFocus onClick={() => onDone(mistakes === 0)}>
            {d.next}
          </button>
        </div>
      )}
    </div>
  );
}
