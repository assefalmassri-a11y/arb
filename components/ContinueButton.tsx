'use client';
import Link from 'next/link';
import { t, tx, type Locale } from '@/lib/i18n';
import { LESSONS } from '@/lib/lessons';
import { useProgress } from '@/lib/progress';

export default function ContinueButton({ locale }: { locale: Locale }) {
  const d = t(locale);
  const p = useProgress();
  const started = p && LESSONS.some((l) => p.lessons[l.id]);
  const next = p ? LESSONS.find((l) => !p.lessons[l.id]) ?? LESSONS[LESSONS.length - 1] : LESSONS[0];
  return (
    <Link href={started ? `/${locale}/lesson/${next.id}/` : `/${locale}/lesson/${LESSONS[0].id}/`} className="btn primary">
      {started ? `${d.continue}: ${tx(next.title, locale)}` : d.start}
    </Link>
  );
}
