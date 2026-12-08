'use client';
import { t, tx, glossLocale, type Locale } from '@/lib/i18n';
import type { Word } from '@/lib/lessons';
import { forms } from '@/lib/alphabet';

export default function WordCard({
  word,
  locale,
  showLatin,
  showGloss,
}: {
  word: Word;
  locale: Locale;
  showLatin: boolean;
  showGloss: boolean;
}) {
  const d = t(locale);
  const gl = glossLocale(locale);
  if (word.letter) {
    const l = word.letter;
    const f = forms(l);
    return (
      <div className="word-card">
        <p className="eyebrow">{d.learnWord}</p>
        <div className="ar letter-big" lang="ar">{l.char}</div>
        <div className="latin">
          {l.nameLatin} · <strong>{l.sound}</strong>
        </div>
        <p>{tx(l.hint, locale)}</p>
        <div className="forms-row ar" lang="ar" dir="rtl">
          {(['initial', 'medial', 'final'] as const).map((k) => (
            <span key={k} title={d[k]}>{f[k]}</span>
          ))}
        </div>
        <p className="small">
          {d.example}: <span className="ar" lang="ar">{l.example.ar}</span> · <em>{l.example.latin}</em> · {tx(l.example, gl)}
        </p>
        <p className="muted small">{d.audioSoon}</p>
      </div>
    );
  }
  return (
    <div className="word-card">
      <p className="eyebrow">{d.learnWord}</p>
      <div className="ar big" lang="ar" dir="rtl">{word.ar}</div>
      {showLatin && <div className="latin">{word.latin}</div>}
      {showGloss && <div className="gloss">{tx(word, gl)}</div>}
      {word.note && <p className="note small">{tx(word.note, locale)}</p>}
      <p className="muted small">{d.audioSoon}</p>
    </div>
  );
}
