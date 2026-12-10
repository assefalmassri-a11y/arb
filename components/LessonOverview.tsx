'use client';
import { t, tx, glossLocale, type Locale } from '@/lib/i18n';
import { tp } from '@/lib/i18n-practice';
import type { Lesson } from '@/lib/lessons';
import { lineAudioId, spokenText } from '@/lib/audio';
import AudioButton from './AudioButton';
import ReportButton from './ReportButton';

/**
 * The whole lesson on one page: every word one under another with its meaning
 * (and note) beside it, then the dialogue. Shown before the exercises.
 */
export default function LessonOverview({
  lesson,
  locale,
  showLatin,
  showGloss,
  onStart,
}: {
  lesson: Lesson;
  locale: Locale;
  showLatin: boolean;
  showGloss: boolean;
  onStart: () => void;
}) {
  const d = t(locale);
  const p = tp(locale);
  const gl = glossLocale(locale);
  return (
    <div className="overview">
      <p className="muted">{p.wholeLessonIntro}</p>
      <section className="card">
        <h2>{p.words}</h2>
        <ul className="example-list overview-list">
          {lesson.words.map((w) => (
            <li key={w.id}>
              <span className="ar" lang="ar" dir="rtl">
                {w.letter ? w.letter.char : w.ar}
              </span>
              <AudioButton id={w.id} text={spokenText(w)} label={d.play} />
              <span className="example-meta">
                {showLatin && <span className="latin small">{w.letter ? `${w.letter.nameLatin} · ${w.letter.sound}` : w.latin}</span>}
                {showGloss && !w.letter && <span className="gloss small">{tx(w, gl)}</span>}
                {w.letter && <span className="note small">{tx(w.letter.hint, locale)}</span>}
              </span>
              <ReportButton itemId={w.id} locale={locale} />
              {w.note && <span className="note small overview-note">{tx(w.note, locale)}</span>}
            </li>
          ))}
        </ul>
      </section>
      {lesson.dialogue && (
        <section className="card dialogue">
          <h2>{d.dialogue}</h2>
          {lesson.dialogue.map((line, i) => (
            <div key={i} className={`bubble ${line.speaker === 'A' ? 'a' : 'b'}`}>
              <div className="ar" lang="ar" dir="rtl">
                {line.ar} <AudioButton id={lineAudioId(lesson.id, i)} text={line.ar} label={d.play} />
              </div>
              {showLatin && <div className="latin small">{line.latin}</div>}
              {showGloss && <div className="gloss small">{tx(line, gl)}</div>}
            </div>
          ))}
        </section>
      )}
      <div className="actions">
        <button className="btn primary" autoFocus onClick={onStart}>
          {p.startExercises}
        </button>
      </div>
    </div>
  );
}
