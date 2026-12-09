'use client';
import { useEffect, useRef, useState } from 'react';
import { t, type Locale } from '@/lib/i18n';
import { tp } from '@/lib/i18n-practice';
import { canRecognize, judge, listenOnce, type ListenError, type Verdict } from '@/lib/pronounce';
import { stopAudio } from '@/lib/audio';

type Result = { verdict: Verdict; heard: string; score: number };

/**
 * "Check my pronunciation" button: listens once with the browser's speech
 * recognition and says whether the learner's word matched the target.
 */
export default function PronounceCheck({
  target,
  locale,
  onResult,
  beforeListen,
}: {
  target: string;
  locale: Locale;
  onResult?: (r: Result) => void;
  /** Called before the mic opens, e.g. to release a recorder holding it. */
  beforeListen?: () => void;
}) {
  const p = tp(locale);
  const [supported, setSupported] = useState<boolean | null>(null);
  const [state, setState] = useState<'idle' | 'listening'>('idle');
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<ListenError | null>(null);
  const abort = useRef<(() => void) | null>(null);

  useEffect(() => {
    setSupported(canRecognize());
    return () => abort.current?.();
  }, []);
  useEffect(() => {
    setResult(null);
    setError(null);
  }, [target]);

  if (supported === null) return null;
  if (!supported) return <p className="note small">{p.recogUnsupported}</p>;

  async function listen() {
    stopAudio();
    beforeListen?.();
    setResult(null);
    setError(null);
    setState('listening');
    const run = listenOnce();
    abort.current = run.abort;
    try {
      const r = judge(await run.result, target);
      setResult(r);
      onResult?.(r);
    } catch (e) {
      setError((typeof e === 'string' ? e : 'other') as ListenError);
    } finally {
      abort.current = null;
      setState('idle');
    }
  }

  const message =
    error === 'blocked' ? null : error === 'network' ? p.recogNetwork : error ? p.noSpeech : null;

  return (
    <div className="pron-check">
      <button
        className={`btn ${state === 'listening' ? 'danger listening' : result?.verdict === 'good' ? 'secondary' : 'primary'} mic`}
        onClick={state === 'listening' ? () => abort.current?.() : listen}
        aria-live="polite"
      >
        {state === 'listening' ? `● ${p.listening}` : result ? `🎤 ${p.tryAgain}` : `🎤 ${p.checkPronounce}`}
      </button>
      {result && (
        <div className={`pron-result ${result.verdict}`} role="status">
          <strong>
            {result.verdict === 'good' ? '✓ ' : result.verdict === 'close' ? '≈ ' : '✗ '}
            {result.verdict === 'good' ? p.pronGood : result.verdict === 'close' ? p.pronClose : p.pronRetry}
          </strong>
          {result.heard && (
            <span className="small">
              {p.heardAs}:{' '}
              <bdi className="ar" lang="ar" dir="rtl">
                {result.heard}
              </bdi>
            </span>
          )}
        </div>
      )}
      {error === 'blocked' && <p className="note small">{t(locale).micBlocked}</p>}
      {message && <p className="muted small">{message}</p>}
      <p className="muted small pron-privacy">{p.recogPrivacy}</p>
    </div>
  );
}
