import type { Locale } from '@/lib/i18n';
import { tp } from '@/lib/i18n-practice';
import PronounceDrill from '@/components/PronounceDrill';

export default async function PronouncePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const p = tp(locale);
  return (
    <>
      <h1>{p.pronounce}</h1>
      <p className="muted">{p.pronounceIntro}</p>
      <PronounceDrill locale={locale} />
    </>
  );
}
