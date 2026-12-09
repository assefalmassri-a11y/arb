import { t, type Locale } from '@/lib/i18n';
import AdminDashboard from '@/components/AdminDashboard';

export default async function Admin({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return (
    <>
      <h1>{t(locale).adminTitle}</h1>
      <AdminDashboard locale={locale} />
    </>
  );
}
