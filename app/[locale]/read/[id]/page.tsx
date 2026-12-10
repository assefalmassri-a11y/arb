import { notFound } from 'next/navigation';
import { LOCALES, type Locale } from '@/lib/i18n';
import { READING_STEPS, readingStepById } from '@/lib/reading';
import ReadingStep from '@/components/ReadingStep';

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => READING_STEPS.map((s) => ({ locale, id: s.id })));
}

export default async function ReadingStepPage({ params }: { params: Promise<{ locale: Locale; id: string }> }) {
  const { locale, id } = await params;
  const step = readingStepById(id);
  if (!step) notFound();
  return <ReadingStep step={step} locale={locale} />;
}
