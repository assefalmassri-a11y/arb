import { notFound } from 'next/navigation';
import { LOCALES, type Locale } from '@/lib/i18n';
import { LEVELS } from '@/lib/levels';
import LevelTest from '@/components/LevelTest';

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => LEVELS.map((l) => ({ locale, n: String(l.n) })));
}

export default async function Page({ params }: { params: Promise<{ locale: Locale; n: string }> }) {
  const { locale, n } = await params;
  const level = LEVELS.find((l) => String(l.n) === n);
  if (!level) notFound();
  return <LevelTest n={level.n} locale={locale} />;
}
