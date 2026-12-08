import Link from 'next/link';
import { t, tx, glossLocale, type Locale } from '@/lib/i18n';
import { LESSONS } from '@/lib/lessons';
import ContinueButton from '@/components/ContinueButton';
import OfflineCard from '@/components/OfflineCard';

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const d = t(locale);
  const features = [
    [d.feature1Title, d.feature1Body],
    [d.feature2Title, d.feature2Body],
    [d.feature3Title, d.feature3Body],
    [d.feature4Title, d.feature4Body],
  ];
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow" lang="ar" dir="rtl">عربي معي</p>
          <h1>{d.tagline}</h1>
          <p className="lead">{d.heroBody}</p>
          <div className="hero-actions">
            <ContinueButton locale={locale} />
            <Link href={`/${locale}/letters/`} className="btn secondary">
              {d.letters}
            </Link>
          </div>
        </div>
        <div className="hero-card" aria-hidden>
          <div className="ar big" lang="ar" dir="rtl">مرحباً! كيف حالك؟</div>
          <div className="latin">marḥaban! kayfa ḥāluka?</div>
          <div className="gloss">{tx({ en: 'Hi! How are you?', sv: 'Hej! Hur mår du?' }, glossLocale(locale))}</div>
        </div>
      </section>
      <section className="features">
        {features.map(([title, body]) => (
          <div key={title} className="card">
            <h2>{title}</h2>
            <p>{body}</p>
          </div>
        ))}
      </section>
      <section className="card">
        <h2>{d.pathTitle}</h2>
        <ol className="mini-path">
          {LESSONS.map((l) => (
            <li key={l.id}>
              <span className="num">{l.number}</span> {tx(l.title, locale)}
            </li>
          ))}
        </ol>
      </section>
      <OfflineCard locale={locale} />
    </>
  );
}
