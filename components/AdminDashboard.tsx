'use client';
import { useState } from 'react';
import { t, type Locale } from '@/lib/i18n';
import { useIsAdmin } from '@/lib/admin';
import AdminLearners from './AdminLearners';
import AdminLessonStats from './AdminLessonStats';
import AdminReports from './AdminReports';

type Tab = 'learners' | 'lessons' | 'reports';

/** Admin page: learners, lesson difficulty and mistake reports. Data is admin-only on the server too. */
export default function AdminDashboard({ locale }: { locale: Locale }) {
  const d = t(locale);
  const admin = useIsAdmin();
  const [tab, setTab] = useState<Tab>('learners');
  if (admin === null) return null;
  if (!admin) return <p className="card">{d.adminOnly}</p>;
  const tabs: [Tab, string][] = [
    ['learners', d.adminLearners],
    ['lessons', d.adminTabLessons],
    ['reports', d.adminTabReports],
  ];
  return (
    <>
      <div className="tabs" role="tablist">
        {tabs.map(([k, label]) => (
          <button key={k} role="tab" aria-selected={tab === k} className={`tab ${tab === k ? 'active' : ''}`} onClick={() => setTab(k)}>
            {label}
          </button>
        ))}
      </div>
      {tab === 'learners' && <AdminLearners locale={locale} />}
      {tab === 'lessons' && <AdminLessonStats locale={locale} />}
      {tab === 'reports' && <AdminReports locale={locale} />}
    </>
  );
}
