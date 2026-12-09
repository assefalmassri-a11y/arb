import type { Locale } from '@/lib/i18n';
import { fmt } from '@/lib/i18n-practice';
import { tb } from '@/lib/i18n-badges';
import type { Badge } from '@/lib/badges';

/** One badge: coloured when earned, grey with a progress bar when not. */
export default function BadgeCard({ badge, locale, value, earnedAt }: { badge: Badge; locale: Locale; value: number; earnedAt?: number }) {
  const b = tb(locale);
  const [title, desc] = b.kinds[badge.kind];
  const shown = Math.min(value, badge.target);
  const date = earnedAt ? new Date(earnedAt).toLocaleDateString(locale) : '';
  return (
    <li className={`badge-card ${earnedAt ? 'earned' : 'locked'}`}>
      <span className="badge-icon" aria-hidden>
        {badge.icon}
      </span>
      <strong>{fmt(title, { n: badge.n })}</strong>
      <span className="muted small">{fmt(desc, { n: badge.n })}</span>
      {earnedAt ? (
        <span className="badge-date small">✓ {fmt(b.earnedOn, { date })}</span>
      ) : badge.target > 1 ? (
        <span className="badge-progress small">
          <span className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={badge.target} aria-valuenow={shown}>
            <span style={{ width: `${Math.round((shown / badge.target) * 100)}%` }} />
          </span>
          <span className="ltr">
            {shown}/{badge.target}
          </span>
        </span>
      ) : null}
    </li>
  );
}
