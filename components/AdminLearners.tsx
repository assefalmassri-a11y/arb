'use client';
import { useEffect, useState } from 'react';
import { t, type Locale } from '@/lib/i18n';
import { contentTitle, fetchLearners, when, type Learner } from '@/lib/admin';
import { displayName } from '@/lib/auth';

const WEEK = 7 * 24 * 60 * 60 * 1000;

/** Every learner with their progress, most recently active first. */
export default function AdminLearners({ locale }: { locale: Locale }) {
  const d = t(locale);
  const [rows, setRows] = useState<Learner[] | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    fetchLearners().then(setRows).catch(() => setError(true));
  }, []);
  if (error) return <p className="card">{d.adminLoadFailed}</p>;
  if (!rows) return null;
  const now = Date.now();
  return (
    <section className="card admin-section">
      <p className="small muted">
        {d.adminLearners}: <strong>{rows.filter((r) => !r.is_admin).length}</strong> · {d.inactiveHint}
      </p>
      <div className="table-scroll">
        <table className="admin-table">
          <thead>
            <tr>
              <th>{d.colLearner}</th>
              <th>{d.colJoined}</th>
              <th>{d.colLastActive}</th>
              <th>{d.colLessons}</th>
              <th>{d.colAvg}</th>
              <th>{d.colLastLesson}</th>
              <th>{d.colPoints}</th>
              <th>{d.colDays}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const last = r.last_activity ?? r.last_sign_in_at;
              const idle = !last || now - new Date(last).getTime() > WEEK;
              return (
                <tr key={r.id} className={idle ? 'idle' : ''}>
                  <td dir="ltr">
                    {r.username ?? displayName(r.email ?? '')}
                    {r.is_admin && <span className="badge">{d.adminBadge}</span>}
                  </td>
                  <td>{when(r.created_at, locale)}</td>
                  <td>{when(last, locale)}</td>
                  <td>{r.lessons}</td>
                  <td>{r.avg_score == null ? '–' : `${r.avg_score}%`}</td>
                  <td>{r.last_lesson ? contentTitle(r.last_lesson, locale) : '–'}</td>
                  <td>{r.points}</td>
                  <td>{r.active_days}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
