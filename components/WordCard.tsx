'use client';
import { t, tx, glossLocale, type Locale } from '@/lib/i18n';
import type { Word } from '@/lib/lessons';
import LetterPositions from './LetterPositions';
import AudioButton from './AudioButton';
import ReportButton from './ReportButton';
import { hasRecording, spokenText } from '@/lib/audio';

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
    return (
      <div className="word-card">
        <p className="eyebrow">{d.learnWord}</p>
        <div className="word-line">
          <div className="ar letter-big" lang="ar">{l.char}</div>
          <AudioButton id={word.id} text={spokenText(word)} label={d.play} big />
          <ReportButton itemId={word.id} locale={locale} />
        </div>
        <div className="latin">
          {l.nameLatin} · <strong>{l.sound}</strong>
        </div>
        <p>{tx(l.hint, locale)}</p>
        <LetterPositions letter={l} locale={locale} />
        {!l.joins && <p className="small note">{d.nonJoining}</p>}
        {!hasRecording(word.id) && <p className="muted small">{d.audioSoon}</p>}
      </div>
    );
  }
  return (
    <div className="word-card">
      <p className="eyebrow">{d.learnWord}</p>
      <div className="word-line">
        <div className="ar big" lang="ar" dir="rtl">{word.ar}</div>
        <AudioButton id={word.id} text={spokenText(word)} label={d.play} big />
        <ReportButton itemId={word.id} locale={locale} />
      </div>
      {showLatin && <div className="latin">{word.latin}</div>}
      {showGloss && <div className="gloss">{tx(word, gl)}</div>}
      {word.note && <p className="note small">{tx(word.note, locale)}</p>}
      {!hasRecording(word.id) && <p className="muted small">{d.audioSoon}</p>}
    </div>
  );
}
