import type { Locale } from '@/lib/i18n';
import { tp } from '@/lib/i18n-practice';
import MistakesList from '@/components/MistakesList';

export default async function Mistakes({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const p = tp(locale);
  return (
    <>
      <h1>{p.mistakes}</h1>
      <p className="muted">{p.mistakesIntro}</p>
      <MistakesList locale={locale} />
    </>
  );
}
