import { notFound } from 'next/navigation';
import { LOCALES, type Locale } from '@/lib/i18n';
import { TOPICS, topicById } from '@/lib/grammar';
import GrammarTopic from '@/components/GrammarTopic';

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => TOPICS.map((x) => ({ locale, id: x.id })));
}

export default async function GrammarPage({ params }: { params: Promise<{ locale: Locale; id: string }> }) {
  const { locale, id } = await params;
  const topic = topicById(id);
  if (!topic) notFound();
  return <GrammarTopic topic={topic} locale={locale} />;
}
