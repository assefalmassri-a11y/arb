'use client';
import Link from 'next/link';
import { t, tx, type Locale } from '@/lib/i18n';
import { STORIES } from '@/lib/stories';
import { useProgress } from '@/lib/progress';

/** The story cards, with a mark on the ones already read. */
export default function StoryList({ locale }: { locale: Locale }) {
  const d = t(locale);
  const p = useProgress();
  return (
    <div className="story-grid">
      {STORIES.map((s, i) => {
        const read = !!p?.lessons[s.id];
        return (
          <Link key={s.id} href={`/${locale}/stories/${s.id}/`} className={`card story-card ${read ? 'read' : ''}`}>
            <span className="story-card-head">
              <span className="story-num">{i + 1}</span>
              <span className="ar story-card-title" lang="ar" dir="rtl">{s.title.ar}</span>
            </span>
            {locale !== 'ar' && <strong>{tx(s.title, locale)}</strong>}
            <span className="muted small">
              {tx(s.blurb, locale)} · {s.lines.length} {d.sentences}
            </span>
            {read && <span className="story-read">✓ {d.storyRead}</span>}
          </Link>
        );
      })}
    </div>
  );
}
