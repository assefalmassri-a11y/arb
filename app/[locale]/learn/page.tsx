import { t, type Locale } from '@/lib/i18n';
import LessonPath from '@/components/LessonPath';

export default async function Learn({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const d = t(locale);
  return (
    <>
      <h1>{d.pathTitle}</h1>
      <p className="muted">{d.pathIntro}</p>
      <LessonPath locale={locale} />
    </>
  );
}
