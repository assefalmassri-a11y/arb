import { t, type Locale } from '@/lib/i18n';
import StoryList from '@/components/StoryList';

export default async function Stories({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const d = t(locale);
  return (
    <>
      <h1>{d.stories}</h1>
      <p className="muted">{d.storiesIntro}</p>
      <StoryList locale={locale} />
    </>
  );
}
