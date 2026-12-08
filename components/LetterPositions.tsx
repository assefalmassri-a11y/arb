import { t, tx, glossLocale, type Locale } from '@/lib/i18n';
import { forms, type Letter } from '@/lib/alphabet';
import { LETTER_EXAMPLES, exampleAudioId, plain, splitMarked, type PosKey } from '@/lib/letter-examples';
import AudioButton from './AudioButton';

const POSITIONS: PosKey[] = ['isolated', 'initial', 'medial', 'final'];

/** A word with the target letter highlighted, e.g. ب[ي]ت. */
export function MarkedWord({ marked }: { marked: string }) {
  const [before, letter, after] = splitMarked(marked);
  return (
    <span className="ar" lang="ar" dir="rtl">
      {before}
      <mark className="hl">{letter}</mark>
      {after}
    </span>
  );
}

/** The four shapes of a letter, each with an everyday example word. */
export default function LetterPositions({ letter, locale }: { letter: Letter; locale: Locale }) {
  const d = t(locale);
  const gl = glossLocale(locale);
  const f = forms(letter);
  const ex = LETTER_EXAMPLES[letter.char];
  return (
    <table className="positions">
      <tbody>
        {POSITIONS.map((k) => {
          const [marked, latin, en, sv] = ex[k];
          return (
            <tr key={k}>
              <th scope="row" className="small muted">{d[k]}</th>
              <td className="ar shape" lang="ar" dir="rtl">{f[k]}</td>
              <td className="word">
                <MarkedWord marked={marked} /> <AudioButton id={exampleAudioId(latin)} text={plain(marked)} label={d.play} />
                <span className="small">
                  <bdi className="latin-inline">{latin}</bdi> · <bdi>{tx({ en, sv }, gl)}</bdi>
                </span>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
