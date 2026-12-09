import { notFound } from 'next/navigation';
import { LOCALES, type Locale } from '@/lib/i18n';
import { VERBS, verbById } from '@/lib/verbs';
import VerbPage from '@/components/VerbPage';

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => VERBS.map((v) => ({ locale, id: v.id })));
}

export default async function VerbRoute({ params }: { params: Promise<{ locale: Locale; id: string }> }) {
  const { locale, id } = await params;
  const verb = verbById(id);
  if (!verb) notFound();
  return <VerbPage verb={verb} locale={locale} />;
}
