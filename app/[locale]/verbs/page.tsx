import type { Locale } from '@/lib/i18n';
import { tp } from '@/lib/i18n-practice';
import VerbList from '@/components/VerbList';

export default async function Verbs({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const p = tp(locale);
  return (
    <>
      <h1>{p.verbs}</h1>
      <p className="muted">{p.verbsIntro}</p>
      <VerbList locale={locale} />
    </>
  );
}
