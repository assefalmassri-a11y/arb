import { t, type Locale } from '@/lib/i18n';
import ReviewSession from '@/components/ReviewSession';

export default async function Review({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return (
    <>
      <h1>{t(locale).reviewTitle}</h1>
      <ReviewSession locale={locale} />
    </>
  );
}
