import { notFound } from 'next/navigation';
import { LOCALES, type Locale } from '@/lib/i18n';
import { LESSONS, lessonById } from '@/lib/lessons';
import LessonPlayer from '@/components/LessonPlayer';

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => LESSONS.map((l) => ({ locale, id: l.id })));
}

export default async function LessonPage({ params }: { params: Promise<{ locale: Locale; id: string }> }) {
  const { locale, id } = await params;
  const lesson = lessonById(id);
  if (!lesson) notFound();
  return <LessonPlayer locale={locale} lessonId={lesson.id} />;
}
