'use client';
import { useEffect, useState } from 'react';
import { t, type Locale } from '@/lib/i18n';
import { contentTitle, fetchLessonStats, type LessonStat } from '@/lib/admin';

/** Lessons ranked by average best score, hardest first. */
export default function AdminLessonStats({ locale }: { locale: Locale }) {
  const d = t(locale);
  const [rows, setRows] = useState<LessonStat[] | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    fetchLessonStats().then(setRows).catch(() => setError(true));
  }, []);
  if (error) return <p className="card">{d.adminLoadFailed}</p>;
  if (!rows) return null;
  return (
    <section className="card admin-section">
      <p className="small muted">{d.lessonStatsHint}</p>
      <div className="table-scroll">
        <table className="admin-table">
          <thead>
            <tr>
              <th>{d.colLessons}</th>
              <th>{d.colFinished}</th>
              <th>{d.colAvg}</th>
              <th>{d.colLow}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.lesson_id}>
                <td>{contentTitle(r.lesson_id, locale)}</td>
                <td>{r.learners}</td>
                <td>
                  <span className="score-bar" style={{ '--score': `${r.avg_score}%` } as React.CSSProperties}>
                    {r.avg_score}%
                  </span>
                </td>
                <td>{r.low_scores}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
