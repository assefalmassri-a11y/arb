import type { Locale } from '@/lib/i18n';
import { tb } from '@/lib/i18n-badges';
import BadgeGrid from '@/components/BadgeGrid';

export default async function Badges({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const b = tb(locale);
  return (
    <>
      <h1>{b.badges}</h1>
      <p className="muted">{b.badgesIntro}</p>
      <BadgeGrid locale={locale} />
    </>
  );
}
