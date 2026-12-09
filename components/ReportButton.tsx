'use client';
import { useState } from 'react';
import { t, type Locale } from '@/lib/i18n';
import { supabase } from '@/lib/supabase';
import { sendReport } from '@/lib/admin';

/** Small ⚑ button: lets anyone report a mistake in a word, letter or sentence. Admins see reports on /admin. */
export default function ReportButton({ itemId, locale }: { itemId: string; locale: Locale }) {
  const d = t(locale);
  const [state, setState] = useState<'idle' | 'sent' | 'error'>('idle');
  if (!supabase()) return null;
  return (
    <button
      type="button"
      className={`report-btn ${state}`}
      aria-label={d.report}
      title={state === 'sent' ? d.reportThanks : state === 'error' ? d.reportFailed : d.report}
      disabled={state === 'sent'}
      onClick={async () => {
        const note = window.prompt(`${d.report}\n${d.reportPrompt}`);
        if (note === null) return;
        const ok = await sendReport(itemId, note.trim(), locale);
        setState(ok ? 'sent' : 'error');
        if (ok) alert(d.reportThanks);
      }}
    >
      {state === 'sent' ? '✓' : '⚑'}
    </button>
  );
}
