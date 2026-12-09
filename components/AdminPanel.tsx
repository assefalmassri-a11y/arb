'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { t, type Locale } from '@/lib/i18n';
import { supabase } from '@/lib/supabase';

/** Overview for admins. Row-level security only returns everyone's rows to admins. */
export default function AdminPanel({ locale }: { locale: Locale }) {
  const d = t(locale);
  const [counts, setCounts] = useState<{ learners: number; lessons: number } | null>(null);
  useEffect(() => {
    const sb = supabase();
    if (!sb) return;
    Promise.all([
      sb.from('profiles').select('id', { count: 'exact', head: true }).eq('is_admin', false),
      sb.from('user_progress').select('lesson_id', { count: 'exact', head: true }),
    ]).then(([p, u]) => setCounts({ learners: p.count ?? 0, lessons: u.count ?? 0 }));
  }, []);
  return (
    <div className="admin-panel">
      <h3>{d.adminTitle}</h3>
      {counts && (
        <p>
          {d.adminLearners}: <strong>{counts.learners}</strong> · {d.adminLessons}: <strong>{counts.lessons}</strong>
        </p>
      )}
      <Link href={`/${locale}/admin/`} className="btn secondary">
        {d.adminOpen}
      </Link>
    </div>
  );
}
