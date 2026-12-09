'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { fmt } from '@/lib/i18n-practice';
import { tb } from '@/lib/i18n-badges';
import { checkBadges, type Badge } from '@/lib/badges';

type Note = { badges: Badge[]; first: boolean };

/**
 * Watches progress and pops up a note when a badge is earned. On the first
 * visit after badges arrived it shows one note for all badges already earned.
 */
export default function BadgeToast({ locale }: { locale: Locale }) {
  const b = tb(locale);
  const [note, setNote] = useState<Note | null>(null);
  useEffect(() => {
    const check = () => {
      const { fresh, first } = checkBadges();
      if (fresh.length) setNote({ badges: fresh, first });
    };
    check();
    window.addEventListener('awm-progress', check);
    window.addEventListener('storage', check);
    return () => {
      window.removeEventListener('awm-progress', check);
      window.removeEventListener('storage', check);
    };
  }, []);
  useEffect(() => {
    if (!note) return;
    const id = setTimeout(() => setNote(null), 8000);
    return () => clearTimeout(id);
  }, [note]);
  if (!note) return null;
  const one = note.badges.length === 1 && !note.first ? note.badges[0] : null;
  return (
    <div className="badge-toast" role="status" aria-live="polite">
      <span className="badge-icon" aria-hidden>
        {one ? one.icon : '🏅'}
      </span>
      <span className="badge-toast-text">
        <strong>{b.newBadge}</strong>
        <span>
          {one
            ? fmt(b.kinds[one.kind][0], { n: one.n })
            : note.first
              ? fmt(b.youHaveBadges, { n: note.badges.length })
              : note.badges
                  .slice(0, 3)
                  .map((x) => fmt(b.kinds[x.kind][0], { n: x.n }))
                  .join(' · ') + (note.badges.length > 3 ? ` +${note.badges.length - 3}` : '')}
        </span>
        <Link href={`/${locale}/badges/`} onClick={() => setNote(null)}>
          {b.seeBadges}
        </Link>
      </span>
      <button type="button" className="badge-toast-close" aria-label={b.close} onClick={() => setNote(null)}>
        ×
      </button>
    </div>
  );
}
