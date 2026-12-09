import type { Locale } from '@/lib/i18n';
import { tp } from '@/lib/i18n-practice';
import PracticeHub from '@/components/PracticeHub';

export default async function Practice({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const p = tp(locale);
  return (
    <>
      <h1>{p.practice}</h1>
      <p className="muted">{p.practiceIntro}</p>
      <PracticeHub locale={locale} />
    </>
  );
}
