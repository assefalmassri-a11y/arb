'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { t, tx, glossLocale, type Locale } from '@/lib/i18n';
import { bareWord, storyLineId, type Gloss, type Story } from '@/lib/stories';
import { playAudio, stopAudio } from '@/lib/audio';
import { completeStory, setPrefs, useProgress } from '@/lib/progress';
import AudioButton from './AudioButton';
import ReportButton from './ReportButton';

/**
 * Reads a story sentence by sentence: 🔊 per sentence, "play the story" reads
 * them all in turn, and every word opens its meaning when tapped.
 */
export default function StoryReader({ story, locale }: { story: Story; locale: Locale }) {
  const d = t(locale);
  const gl = glossLocale(locale);
  const p = useProgress();
  const showLatin = p?.prefs.showLatin ?? true;
  const showGloss = p?.prefs.showGloss ?? true;
  const [word, setWord] = useState<Gloss | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const [earned, setEarned] = useState<number | null>(null);
  const run = useRef(0);

  // Stop the audio when leaving the page.
  useEffect(
    () => () => {
      run.current++;
      stopAudio();
    },
    [],
  );

  async function playAll() {
    if (active !== null) {
      run.current++;
      stopAudio();
      setActive(null);
      return;
    }
    const me = ++run.current;
    for (let i = 0; i < story.lines.length; i++) {
      if (run.current !== me) return;
      setActive(i);
      try {
        await playAudio(storyLineId(story.id, i), story.lines[i].ar, true);
      } catch {
        break; // autoplay blocked or file missing
      }
      if (run.current !== me) return;
      await new Promise((r) => setTimeout(r, 350));
    }
    if (run.current === me) setActive(null);
  }

  const read = !!p?.lessons[story.id];

  return (
    <>
      <p className="muted">
        <Link href={`/${locale}/stories/`}>{locale === 'ar' ? '→' : '←'} {d.allStories}</Link>
      </p>
      <h1 className="story-title">
        <span className="ar" lang="ar" dir="rtl">{story.title.ar}</span>
        {locale !== 'ar' && <span className="muted"> · {tx(story.title, locale)}</span>}
      </h1>
      <p className="muted">{d.tapWord}</p>
      <div className="story-tools">
        <button type="button" className={`btn ${active !== null ? 'secondary' : 'primary'}`} onClick={playAll}>
          {active !== null ? `⏹ ${d.stopStory}` : `▶ ${d.playStory}`}
        </button>
        <div className="toggles small">
          <label>
            <input type="checkbox" checked={showLatin} onChange={(e) => setPrefs({ showLatin: e.target.checked })} /> {d.showLatin}
          </label>
          <label>
            <input type="checkbox" checked={showGloss} onChange={(e) => setPrefs({ showGloss: e.target.checked })} /> {d.showGloss}
          </label>
        </div>
      </div>

      <ol className="story-lines">
        {story.lines.map((line, i) => (
          <li key={i} className={`story-line ${active === i ? 'active' : ''}`}>
            <div className="story-line-ar">
              <AudioButton id={storyLineId(story.id, i)} text={line.ar} label={d.play} />
              <ReportButton itemId={storyLineId(story.id, i)} locale={locale} />
              <p className="ar" lang="ar" dir="rtl">
                {line.ar.split(' ').map((tok, j) => {
                  const g = story.glossary[bareWord(tok)];
                  return (
                    <span key={j}>
                      {j > 0 && ' '}
                      {g ? (
                        <button
                          type="button"
                          className={`story-word ${word === g ? 'selected' : ''}`}
                          onClick={() => setWord(word === g ? null : g)}
                        >
                          {tok}
                        </button>
                      ) : (
                        tok
                      )}
                    </span>
                  );
                })}
              </p>
            </div>
            {showLatin && <div className="latin">{line.latin}</div>}
            {showGloss && <div className="story-gloss">{tx(line, gl)}</div>}
          </li>
        ))}
      </ol>

      <div className="story-end">
        {earned !== null ? (
          <p className="story-earned">
            ✓ {d.storyRead}
            {earned > 0 && ` · +${earned} ${d.earned}`}
          </p>
        ) : (
          <button type="button" className="btn primary" onClick={() => setEarned(completeStory(story.id))}>
            {read ? `✓ ${d.storyRead}` : d.finishStory}
          </button>
        )}
        <Link href={`/${locale}/stories/`} className="btn secondary">
          {d.allStories}
        </Link>
      </div>

      {word && (
        <div className="word-sheet" role="dialog" aria-live="polite">
          <div className="word-sheet-inner">
            <span className="ar" lang="ar" dir="rtl">{word.ar}</span>
            <AudioButton id={`story-word:${word.ar}`} text={word.ar} label={d.play} />
            <span className="latin">{word.latin}</span>
            <strong className="gloss">{tx(word, gl)}</strong>
            <button type="button" className="icon-btn word-sheet-close" aria-label={d.closeWord} onClick={() => setWord(null)}>
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
}
