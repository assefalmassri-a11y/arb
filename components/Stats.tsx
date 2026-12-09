'use client';
import { t, type Locale } from '@/lib/i18n';
import Link from 'next/link';
import { useProgress, stats } from '@/lib/progress';
import { tb } from '@/lib/i18n-badges';
import { useBadges, BADGES } from '@/lib/badges';

/** Streak, total points and today's goal. Renders nothing before hydration. */
export default function Stats({ locale }: { locale: Locale }) {
  const d = t(locale);
  const p = useProgress();
  const badges = useBadges();
  if (!p) return null;
  const earned = badges ? BADGES.filter((b) => badges.earned[b.id]).length : 0;
  const s = stats(p);
  const pct = Math.min(100, Math.round((s.today / s.goal) * 100));
  return (
    <section className="stats" aria-label={d.yourStats}>
      <div className={`stat ${s.streak ? 'hot' : ''}`}>
        <span className="stat-icon" aria-hidden>🔥</span>
        <span className="stat-num">{s.streak}</span>
        <span className="stat-label">{d.streakDays}</span>
      </div>
      <div className="stat">
        <span className="stat-icon" aria-hidden>⭐</span>
        <span className="stat-num">{s.total}</span>
        <span className="stat-label">{d.xp}</span>
      </div>
      <Link href={`/${locale}/badges/`} className="stat stat-link">
        <span className="stat-icon" aria-hidden>🏅</span>
        <span className="stat-num">{earned}</span>
        <span className="stat-label">{tb(locale).badges}</span>
      </Link>
      <div className="stat goal">
        <span className="stat-label">
          {d.dailyGoal}: {Math.min(s.today, s.goal)}/{s.goal} {s.today >= s.goal ? '✓' : ''}
        </span>
        <div className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={s.goal} aria-valuenow={Math.min(s.today, s.goal)}>
          <span style={{ width: `${pct}%` }} />
        </div>
        <span className="stat-label small">{s.today >= s.goal ? d.goalDone : d.goalHint}</span>
      </div>
    </section>
  );
}
