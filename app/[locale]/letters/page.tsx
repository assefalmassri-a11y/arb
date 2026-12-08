import { t, tx, glossLocale, type Locale } from '@/lib/i18n';
import { ALPHABET, LATIN_GUIDE, forms } from '@/lib/alphabet';

export default async function Letters({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const d = t(locale);
  const gl = glossLocale(locale);
  return (
    <>
      <h1>{d.lettersTitle}</h1>
      <p className="muted">{d.lettersIntro}</p>
      <div className="letter-grid">
        {ALPHABET.map((l) => {
          const f = forms(l);
          return (
            <article key={l.char} className="letter-card">
              <div className="letter-head">
                <span className="ar letter-big" lang="ar">{l.char}</span>
                <span>
                  <strong>{l.nameLatin}</strong> <span className="ar" lang="ar">{l.name}</span>
                  <br />
                  <span className="sound">{l.sound}</span>
                </span>
              </div>
              <p className="small">{tx(l.hint, locale)}</p>
              <dl className="forms" dir="rtl">
                {(['isolated', 'initial', 'medial', 'final'] as const).map((k) => (
                  <div key={k}>
                    <dt className="small muted" dir={locale === 'ar' ? 'rtl' : 'ltr'}>{d[k]}</dt>
                    <dd className="ar" lang="ar">{f[k]}</dd>
                  </div>
                ))}
              </dl>
              {!l.joins && <p className="small note">{d.nonJoining}</p>}
              <p className="small example">
                {d.example}: <span className="ar" lang="ar">{l.example.ar}</span> <em>{l.example.latin}</em> · {tx(l.example, gl)}
              </p>
            </article>
          );
        })}
      </div>
      <section className="card" id="latin">
        <h2>{d.latinGuideTitle}</h2>
        <table className="guide">
          <tbody>
            {LATIN_GUIDE.map((g) => (
              <tr key={g.sym}>
                <th>{g.sym}</th>
                <td className="ar" lang="ar">{g.ar}</td>
                <td>{tx(g, gl)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
