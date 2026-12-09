import type { Locale } from '@/lib/i18n';
import { tp } from '@/lib/i18n-practice';
import Dictation from '@/components/Dictation';

export default async function DictationPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const p = tp(locale);
  return (
    <>
      <h1>{p.dictation}</h1>
      <p className="muted">{p.dictationIntro}</p>
      <Dictation locale={locale} />
    </>
  );
}
