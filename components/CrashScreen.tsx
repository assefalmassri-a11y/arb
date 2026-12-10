'use client';
import { useEffect, useState } from 'react';
import { recover } from '@/lib/recover';

/**
 * Shown instead of a blank error page. On the first crash of a session it
 * refreshes the app on its own (see lib/recover.ts); after that it explains
 * and offers the same fix as buttons. Text is in Arabic and English because a
 * crash can happen before the language is known.
 */
export default function CrashScreen({ error, retry }: { error: Error & { digest?: string }; retry?: () => void }) {
  const [fixing, setFixing] = useState(false);
  useEffect(() => {
    console.error(error);
    if (recover(false)) setFixing(true);
  }, [error]);
  return (
    <div className="crash" role="alert">
      <div className="crash-icon" aria-hidden>
        🔄
      </div>
      {fixing ? (
        <>
          <h1 dir="rtl">جارٍ تحديث التطبيق…</h1>
          <p dir="ltr">Updating the app…</p>
        </>
      ) : (
        <>
          <h1 dir="rtl">حدث خطأ</h1>
          <p dir="rtl">نأسف! جرّب مرة أخرى، أو حدّث التطبيق. تقدّمك محفوظ.</p>
          <p dir="ltr">Something went wrong. Try again, or refresh the app. Your progress is kept.</p>
          <div className="crash-actions">
            <button type="button" className="btn" onClick={() => (retry ? retry() : location.reload())}>
              إعادة المحاولة · Try again
            </button>
            <button
              type="button"
              className="btn primary"
              onClick={() => {
                setFixing(true);
                recover(true);
              }}
            >
              تحديث التطبيق · Refresh the app
            </button>
          </div>
        </>
      )}
    </div>
  );
}
