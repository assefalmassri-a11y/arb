'use client';
import Link from 'next/link';
import { tx, type Locale } from '@/lib/i18n';
import { tp } from '@/lib/i18n-practice';
import { TOPICS, topicProgressId, type TopicGroup } from '@/lib/grammar';
import { VERBS, verbProgressId } from '@/lib/verbs';
import { useProgress } from '@/lib/progress';
import { ALL_WORDS } from '@/lib/lessons';

/** The Practice page: grammar topics, verbs, and numbers/time/dates. */
export default function PracticeHub({ locale }: { locale: Locale }) {
  const p = tp(locale);
  const progress = useProgress();
  const done = (id: string) => !!progress?.lessons[id];
  const verbsDone = VERBS.filter((v) => done(verbProgressId(v.id))).length;
  const missed = Object.keys(progress?.mistakes ?? {}).filter((id) => ALL_WORDS[id]).length;

  const topicCards = (group: TopicGroup) =>
    TOPICS.filter((x) => x.group === group).map((x) => (
      <Link key={x.id} href={`/${locale}/grammar/${x.id}/`} className={`card story-card ${done(topicProgressId(x.id)) ? 'read' : ''}`}>
        <span className="ar story-card-title" lang="ar" dir="rtl">
          {x.title.ar}
        </span>
        {locale !== 'ar' && <strong>{tx(x.title, locale)}</strong>}
        <span className="muted small">{tx(x.objective, locale)}</span>
        {done(topicProgressId(x.id)) && <span className="story-read">✓ {p.doneMark}</span>}
      </Link>
    ));

  return (
    <>
      <section className="practice-section">
        <h2>{p.grammar}</h2>
        <p className="muted small">{p.grammarIntro}</p>
        <div className="story-grid">{topicCards('grammar')}</div>
      </section>
      <section className="practice-section">
        <h2>{p.verbs}</h2>
        <div className="story-grid">
          <Link href={`/${locale}/verbs/`} className={`card story-card ${verbsDone === VERBS.length ? 'read' : ''}`}>
            <span className="ar story-card-title" lang="ar" dir="rtl">
              كَتَبَ · ذَهَبَ · أَكَلَ
            </span>
            <span className="muted small">{p.verbsIntro}</span>
            <span className="story-read">
              {verbsDone}/{VERBS.length}
            </span>
          </Link>
        </div>
      </section>
      <section className="practice-section">
        <div className="story-grid">
          <Link href={`/${locale}/mistakes/`} className="card story-card">
            <span className="story-card-head">
              <span className="story-num">{missed}</span>
              <strong>{p.mistakes}</strong>
            </span>
            <span className="muted small">{p.mistakesIntro}</span>
          </Link>
          <Link href={`/${locale}/dictation/`} className={`card story-card ${done('dictation') ? 'read' : ''}`}>
            <span className="story-card-head">
              <span className="story-num" aria-hidden>✍️</span>
              <strong>{p.dictation}</strong>
            </span>
            <span className="muted small">{p.dictationIntro}</span>
            {done('dictation') && <span className="story-read">✓ {p.doneMark}</span>}
          </Link>
          <Link href={`/${locale}/pronounce/`} className={`card story-card ${done('pronounce') ? 'read' : ''}`}>
            <span className="story-card-head">
              <span className="story-num" aria-hidden>🎤</span>
              <strong>{p.pronounce}</strong>
            </span>
            <span className="muted small">{p.pronounceIntro}</span>
            {done('pronounce') && <span className="story-read">✓ {p.doneMark}</span>}
          </Link>
        </div>
      </section>
      <section className="practice-section">
        <h2>{p.numbersTime}</h2>
        <p className="muted small">{p.numbersTimeIntro}</p>
        <div className="story-grid">{topicCards('numbers')}</div>
      </section>
    </>
  );
}
