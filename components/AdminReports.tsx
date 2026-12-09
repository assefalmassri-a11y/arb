'use client';
import { useCallback, useEffect, useState } from 'react';
import { t, type Locale } from '@/lib/i18n';
import { deleteReport, fetchReports, setReportResolved, when, type Report } from '@/lib/admin';

/** Mistake reports sent with the ⚑ button. Open ones first. */
export default function AdminReports({ locale }: { locale: Locale }) {
  const d = t(locale);
  const [rows, setRows] = useState<Report[] | null>(null);
  const [error, setError] = useState(false);
  const [showResolved, setShowResolved] = useState(false);
  const load = useCallback(() => {
    fetchReports().then(setRows).catch(() => setError(true));
  }, []);
  useEffect(load, [load]);
  if (error) return <p className="card">{d.adminLoadFailed}</p>;
  if (!rows) return null;
  const list = rows.filter((r) => showResolved || !r.resolved);
  const act = (f: Promise<void>) => f.then(load).catch(() => alert(d.adminLoadFailed));
  return (
    <section className="card admin-section">
      <label className="small">
        <input type="checkbox" checked={showResolved} onChange={(e) => setShowResolved(e.target.checked)} /> {d.showResolved}
      </label>
      {list.length === 0 && <p>{d.noReports}</p>}
      <ul className="report-list">
        {list.map((r) => (
          <li key={r.id} className={r.resolved ? 'idle' : ''}>
            <div>
              <code dir="ltr">{r.item_id}</code>
              {r.page && (
                <a className="small" href={r.page} target="_blank" rel="noreferrer" dir="ltr">
                  {' '}
                  ↗
                </a>
              )}
              <span className="small muted">
                {' '}
                · {when(r.created_at, locale)}
                {r.locale ? ` · ${r.locale}` : ''}
              </span>
            </div>
            {r.note && <p>{r.note}</p>}
            <div className="hero-actions">
              <button className="btn secondary" onClick={() => act(setReportResolved(r.id, !r.resolved))}>
                {r.resolved ? d.reopen : d.resolve}
              </button>
              <button className="linklike small" onClick={() => confirm(`${d.del}?`) && act(deleteReport(r.id))}>
                {d.del}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
