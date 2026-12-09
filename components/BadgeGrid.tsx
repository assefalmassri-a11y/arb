'use client';
import type { Locale } from '@/lib/i18n';
import { fmt } from '@/lib/i18n-practice';
import { tb } from '@/lib/i18n-badges';
import { BADGES, useBadges } from '@/lib/badges';
import BadgeCard from './BadgeCard';

/** All badges, earned first. Renders nothing before hydration. */
export default function BadgeGrid({ locale }: { locale: Locale }) {
  const b = tb(locale);
  const s = useBadges();
  if (!s) return null;
  const count = BADGES.filter((x) => s.earned[x.id]).length;
  // Earned badges first (newest first), then the rest by how close they are.
  const list = [...BADGES].sort((x, y) => {
    const ex = s.earned[x.id] ?? 0;
    const ey = s.earned[y.id] ?? 0;
    if (ex || ey) return ey - ex;
    return y.value(s.p) / y.target - x.value(s.p) / x.target;
  });
  return (
    <>
      <p className="badge-count">
        🏅 {fmt(b.earnedCount, { n: count, total: BADGES.length })}
      </p>
      <ul className="badge-grid">
        {list.map((x) => (
          <BadgeCard key={x.id} badge={x} locale={locale} value={x.value(s.p)} earnedAt={s.earned[x.id]} />
        ))}
      </ul>
    </>
  );
}
