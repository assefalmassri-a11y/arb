'use client';
import { useState } from 'react';
import Link from 'next/link';
import { t, tx, glossLocale, type Locale } from '@/lib/i18n';
import { tp, fmt } from '@/lib/i18n-practice';
import { ALL_WORDS } from '@/lib/lessons';
import { LEVELS, PASS_MARK, TEST_SIZE, testId, testOpen, testSteps, passed } from '@/lib/levels';
import { completePractice, recordAnswer, useProgress } from '@/lib/progress';
import Quiz from './Quiz';

/** End-of-level test: intro, 15 questions, then pass/fail and the certificate link. */
export default function LevelTest({ n, locale }: { n: number; locale: Locale }) {
  const d = t(locale);
  const p = tp(locale);
  const progress = useProgress();
  const [started, setStarted] = useState(false);
  const level = LEVELS[n - 1];
  const title = `${p.levelTest} · ${tx(level.title, locale)}`;
  const back = `/${locale}/learn/`;
  const certLink = (
    <Link className="btn secondary" href={`/${locale}/certificate/${n}/`}>
      🎓 {p.certificate}
    </Link>
  );

  if (started) {
    return (
      <Quiz
        locale={locale}
        title={title}
        build={(rand) => testSteps(n, glossLocale(locale), rand)}
        onAnswer={(step, ok) => ALL_WORDS[step.word.id] && recordAnswer(step.word.id, ok)}
        onFinish={(score, correct) => completePractice(testId(n), score, correct)}
        backHref={back}
        backLabel={d.backToPath}
        doneTitle={`🏆 ${p.levelTest}`}
        end={(score) =>
          score >= PASS_MARK ? (
            <>
              <p className="test-result ok">{p.testPassed}</p>
              <div className="hero-actions">{certLink}</div>
            </>
          ) : (
            <p className="test-result bad">{p.testFailed}</p>
          )
        }
      />
    );
  }
  if (!progress) return null;
  const best = progress.lessons[testId(n)]?.best;
  const open = testOpen(progress, n);
  return (
    <div className="topic">
      <p className="eyebrow">
        <Link href={back}>{d.backToPath}</Link>
      </p>
      <h1>🏆 {title}</h1>
      <div className="card">
        <p>{fmt(p.levelTestIntro, { n: TEST_SIZE, pass: PASS_MARK })}</p>
        {best !== undefined && (
          <p className="muted">
            {p.bestScore}: {best}%
          </p>
        )}
        {!open && <p className="note">{p.testLocked}</p>}
        <div className="hero-actions">
          <button className="btn primary" disabled={!open} onClick={() => setStarted(true)}>
            {p.startTest}
          </button>
          {passed(progress, n) && certLink}
        </div>
      </div>
    </div>
  );
}
