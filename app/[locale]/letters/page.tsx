import Link from 'next/link';
import { t, tx, glossLocale, type Locale } from '@/lib/i18n';
import { ALPHABET, LATIN_GUIDE } from '@/lib/alphabet';
import LetterPositions from '@/components/LetterPositions';
import LetterSounds from '@/components/LetterSounds';

export default async function Letters({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const d = t(locale);
  const gl = glossLocale(locale);
  return (
    <>
      <h1>{d.lettersTitle}</h1>
      <p className="muted">{d.lettersIntro}</p>
      <p>
        <Link href={`/${locale}/write/`} className="btn primary">
          ✍️ {d.practiceWriting}
        </Link>
      </p>
      <div className="letter-grid">
        {ALPHABET.map((l, i) => {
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
              <LetterSounds letter={l} label={d.letterSound} />
              <LetterPositions letter={l} locale={locale} />
              {!l.joins && <p className="small note">{d.nonJoining}</p>}
              <Link href={`/${locale}/write/?l=${i + 1}`} className="small write-link">
                ✍️ {d.practiceWriting}
              </Link>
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
