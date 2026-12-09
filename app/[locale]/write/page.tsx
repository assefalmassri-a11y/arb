import { t, type Locale } from '@/lib/i18n';
import WritePractice from '@/components/WritePractice';

export default async function Write({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const d = t(locale);
  return (
    <>
      <h1>{d.writeTitle}</h1>
      <p className="muted">{d.writeIntro}</p>
      <WritePractice locale={locale} />
    </>
  );
}
