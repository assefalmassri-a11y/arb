import { notFound } from 'next/navigation';
import { LOCALES, type Locale } from '@/lib/i18n';
import { STORIES, getStory } from '@/lib/stories';
import StoryReader from '@/components/StoryReader';

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => STORIES.map((s) => ({ locale, id: s.id })));
}

export default async function StoryPage({ params }: { params: Promise<{ locale: Locale; id: string }> }) {
  const { locale, id } = await params;
  const story = getStory(id);
  if (!story) notFound();
  return <StoryReader story={story} locale={locale} />;
}
