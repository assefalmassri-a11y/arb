'use client';
import { t, tx, glossLocale, type Locale } from '@/lib/i18n';
import { tp } from '@/lib/i18n-practice';
import { PERSONS, conjugate, verbAudioId, type Verb, type Tense } from '@/lib/verbs';
import AudioButton from './AudioButton';

/** One verb in the past and the present for all eight persons. */
export default function VerbTable({ verb, locale, showLatin }: { verb: Verb; locale: Locale; showLatin: boolean }) {
  const d = t(locale);
  const p = tp(locale);
  const gl = glossLocale(locale);
  const tenses: Tense[] = ['past', 'present'];
  return (
    <div className="table-scroll">
      <table className="verb-table">
        <thead>
          <tr>
            <th />
            <th>{p.past}</th>
            <th>{p.present}</th>
          </tr>
        </thead>
        <tbody>
          {PERSONS.map((person) => (
            <tr key={person.id}>
              <th scope="row">
                <span className="ar" lang="ar">
                  {person.ar}
                </span>
                <span className="muted small">{tx(person, gl)}</span>
              </th>
              {tenses.map((tense) => {
                const f = conjugate(verb, tense, person.id);
                return (
                  <td key={tense}>
                    <span className="verb-form">
                      <span className="ar" lang="ar" dir="rtl">
                        {f.ar}
                      </span>
                      <AudioButton id={verbAudioId(verb.id, tense, person.id)} text={`${person.ar} ${f.ar}`} label={d.play} />
                    </span>
                    {showLatin && <span className="latin small">{f.latin}</span>}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
