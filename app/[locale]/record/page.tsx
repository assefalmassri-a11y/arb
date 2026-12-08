import { t, type Locale } from '@/lib/i18n';
import Recorder from '@/components/Recorder';

/** Not in the menu: a working page for the native speaker who records the audio. */
export const metadata = { robots: { index: false } };

export default async function Record({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const d = t(locale);
  return (
    <>
      <h1>{d.recordTitle}</h1>
      <p className="muted">{d.recordIntro}</p>
      <Recorder locale={locale} />
    </>
  );
}
