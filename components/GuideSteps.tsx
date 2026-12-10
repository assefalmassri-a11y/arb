'use client';
import { t, tx, glossLocale, type Locale } from '@/lib/i18n';
import { guideFor } from '@/lib/grammar-guide';
import { useProgress } from '@/lib/progress';
import AudioButton from './AudioButton';

/** Numbered step-by-step explanation for a Practice topic, examples under each step. */
export default function GuideSteps({ id, title, locale }: { id: string; title: string; locale: Locale }) {
  const d = t(locale);
  const gl = glossLocale(locale);
  const progress = useProgress();
  const showLatin = progress?.prefs.showLatin ?? true;
  const steps = guideFor(id);
  if (!steps.length) return null;
  return (
    <section className="card guide">
      <h2>{title}</h2>
      <ol className="guide-steps">
        {steps.map((s, i) => (
          <li key={i}>
            <h3>{tx(s.title, locale)}</h3>
            <p>
              <bdi dir="auto">{tx(s.text, locale)}</bdi>
            </p>
            {s.examples.length > 0 && (
              <ul className="example-list">
                {s.examples.map((e, j) => (
                  <li key={j}>
                    <span className="ar" lang="ar" dir="rtl">
                      {e.ar}
                    </span>
                    <AudioButton id={`guide-${id}.${i}.${j}`} text={e.ar} label={d.play} />
                    <span className="example-meta">
                      {showLatin && <span className="latin small">{e.latin}</span>}
                      <span className="gloss small">{tx(e, gl)}</span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
