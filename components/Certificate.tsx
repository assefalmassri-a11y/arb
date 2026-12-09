'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { t, tx, type Locale } from '@/lib/i18n';
import { tp, fmt } from '@/lib/i18n-practice';
import { LEVELS, testId, passed } from '@/lib/levels';
import { useProgress } from '@/lib/progress';

const NAME_KEY = 'awm-cert-name';

/** A printable certificate for a passed level. The name is kept on this device. */
export default function Certificate({ n, locale }: { n: number; locale: Locale }) {
  const d = t(locale);
  const p = tp(locale);
  const progress = useProgress();
  const [name, setName] = useState('');
  useEffect(() => {
    try {
      setName(localStorage.getItem(NAME_KEY) ?? '');
    } catch {}
  }, []);
  if (!progress) return null;
  const level = LEVELS[n - 1];
  if (!passed(progress, n)) {
    return (
      <div className="card">
        <p>{p.testLocked}</p>
        <Link className="btn primary" href={`/${locale}/test/${n}/`}>
          {p.levelTest}
        </Link>
      </div>
    );
  }
  const rec = progress.lessons[testId(n)];
  const date = new Date(rec.completedAt).toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' });
  return (
    <>
      <div className="no-print">
        <label className="cert-form">
          <span>{p.certName}</span>
          <input
            value={name}
            maxLength={60}
            onChange={(e) => {
              setName(e.target.value);
              try {
                localStorage.setItem(NAME_KEY, e.target.value);
              } catch {}
            }}
          />
        </label>
      </div>
      <section className="certificate">
        <p className="cert-brand" lang="ar">
          عربي معي
        </p>
        <p className="muted">{d.appName}</p>
        <h1 className="cert-title">🎓 {p.certTitle}</h1>
        <p className="cert-name">{name || '…'}</p>
        <p className="cert-level">{fmt(p.certBody, { level: tx(level.title, locale), score: rec.best })}</p>
        <p className="cert-date">{date}</p>
      </section>
      <div className="actions no-print">
        <button className="btn primary" onClick={() => window.print()}>
          🖨️ {p.printCert}
        </button>
      </div>
    </>
  );
}
