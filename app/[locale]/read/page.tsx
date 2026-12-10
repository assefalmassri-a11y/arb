import type { Locale } from '@/lib/i18n';
import { tr } from '@/lib/i18n-reading';
import ReadingPath from '@/components/ReadingPath';

export default async function Read({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const r = tr(locale);
  return (
    <>
      <h1>{r.reading}</h1>
      <p className="muted">{r.readingIntro}</p>
      <ReadingPath locale={locale} />
    </>
  );
}
