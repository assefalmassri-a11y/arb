'use client';
import { t, type Locale } from '@/lib/i18n';
import { applyUpdate, installApp, prepareOffline, useOffline } from '@/lib/offline';

/** Install button and offline download status. Hidden when there is nothing to say. */
export default function OfflineCard({ locale }: { locale: Locale }) {
  const d = t(locale);
  const s = useOffline();
  const pct = s.progress ? Math.round((s.progress.done / s.progress.total) * 100) : 0;
  const showInstall = !s.installed;
  return (
    <section className="card offline-card">
      {showInstall && (
        <>
          <h2>📲 {d.installApp}</h2>
          <p>{d.installBody}</p>
          {s.canInstall ? (
            <div className="hero-actions">
              <button className="btn primary" onClick={() => installApp()}>
                {d.installApp}
              </button>
            </div>
          ) : (
            <p className="small">{s.ios ? d.installIos : d.installHint}</p>
          )}
        </>
      )}
      {s.updateReady && (
        <p className="offline-line">
          {d.updateReady}{' '}
          <button className="btn secondary small" onClick={() => applyUpdate()}>
            {d.updateNow}
          </button>
        </p>
      )}
      {s.progress ? (
        <div className="offline-line">
          <span className="small">
            {d.offlineSaving} · {pct}%
          </span>
          <div className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
            <span style={{ width: `${pct}%` }} />
          </div>
        </div>
      ) : s.ready ? (
        <p className="offline-line small ok">{d.offlineReady}</p>
      ) : s.failed ? (
        <p className="offline-line small">{d.offlineFailed}</p>
      ) : s.online ? (
        <p className="offline-line">
          <button className="btn secondary small" onClick={() => prepareOffline(locale, true)}>
            {d.offlineSave}
          </button>
        </p>
      ) : null}
    </section>
  );
}
