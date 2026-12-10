import { notFound } from 'next/navigation';
import { LOCALES, isLocale, dir, t } from '@/lib/i18n';
import Header from '@/components/Header';
import DocLang from '@/components/DocLang';
import BadgeToast from '@/components/BadgeToast';
import MarksMode from '@/components/MarksMode';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <div dir={dir(locale)} lang={locale} className={`app locale-${locale}`}>
      <DocLang locale={locale} />
      <Header locale={locale} />
      <main className="container">{children}</main>
      <BadgeToast locale={locale} />
      <MarksMode />
      <footer className="footer container">{t(locale).footer}</footer>
    </div>
  );
}
