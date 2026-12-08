'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { t, type Locale } from '@/lib/i18n';
import { hasRecording } from '@/lib/audio';
import { recordingGroups, type RecordItem } from '@/lib/recording-items';
import { clipIds, deleteClip, getClip, putClip } from '@/lib/recordings-store';
import { makeZip } from '@/lib/zip';

const extFor = (type: string) => (type.includes('mp4') || type.includes('aac') ? 'm4a' : type.includes('ogg') ? 'ogg' : 'webm');

function pickMime() {
  const options = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus'];
  return options.find((m) => typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(m));
}

/**
 * Page for a native speaker to record every word and dialogue line.
 * Clips stay in this browser until downloaded as one zip, which goes into public/audio/.
 */
export default function Recorder({ locale }: { locale: Locale }) {
  const d = t(locale);
  const groups = useMemo(() => recordingGroups(), []);
  const total = groups.reduce((a, g) => a + g.items.length, 0);
  const [done, setDone] = useState<Set<string>>(new Set());
  const [active, setActive] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const rec = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);

  useEffect(() => {
    clipIds().then((ids) => setDone(new Set(ids))).catch(() => {});
    return () => stream.current?.getTracks().forEach((tr) => tr.stop());
  }, []);

  async function start(item: RecordItem) {
    setError('');
    try {
      stream.current ??= await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    } catch {
      setError(d.micBlocked);
      return;
    }
    const mime = pickMime();
    const r = new MediaRecorder(stream.current, mime ? { mimeType: mime } : undefined);
    const chunks: Blob[] = [];
    r.ondataavailable = (e) => chunks.push(e.data);
    r.onstop = async () => {
      const blob = new Blob(chunks, { type: r.mimeType || mime || 'audio/webm' });
      await putClip(item.id, blob);
      setDone((s) => new Set(s).add(item.id));
      new Audio(URL.createObjectURL(blob)).play().catch(() => {});
    };
    rec.current = r;
    r.start();
    setActive(item.id);
  }

  function stop() {
    rec.current?.stop();
    rec.current = null;
    setActive(null);
  }

  async function play(id: string) {
    const blob = await getClip(id);
    if (blob) new Audio(URL.createObjectURL(blob)).play().catch(() => {});
  }

  async function remove(id: string) {
    await deleteClip(id);
    setDone((s) => {
      const n = new Set(s);
      n.delete(id);
      return n;
    });
  }

  async function downloadAll() {
    setBusy(true);
    try {
      const files = [];
      for (const id of await clipIds()) {
        const blob = await getClip(id);
        if (blob) files.push({ name: `${id}.${extFor(blob.type)}`, blob });
      }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(await makeZip(files));
      a.download = 'arabic-with-me-audio.zip';
      a.click();
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="record-bar card">
        <strong>
          {d.recorded}: {done.size}/{total}
        </strong>
        <button className="btn primary" disabled={!done.size || busy} onClick={downloadAll}>
          {d.downloadAll}
        </button>
      </div>
      {error && <p className="note">{error}</p>}
      {groups.map((g) => (
        <section key={g.lessonId} className="record-group">
          <h2>
            <bdi>
              {g.number}. {g.title}
            </bdi>
          </h2>
          <ul className="record-list">
            {g.items.map((it) => {
              const recording = active === it.id;
              return (
                <li key={it.id} className={done.has(it.id) ? 'done' : ''}>
                  <span className="rec-text">
                    <span className="ar" lang="ar" dir="rtl">{it.ar}</span>
                    <span className="small">
                      <bdi className="latin-inline">{it.latin}</bdi> · <bdi>{it.en}</bdi>
                    </span>
                  </span>
                  <span className="rec-actions">
                    {hasRecording(it.id) && <span className="small muted">{d.onSite}</span>}
                    <button
                      className={`btn ${recording ? 'danger' : 'secondary'}`}
                      disabled={!!active && !recording}
                      onClick={() => (recording ? stop() : start(it))}
                    >
                      {recording ? `■ ${d.stop}` : `● ${d.record}`}
                    </button>
                    {done.has(it.id) && (
                      <>
                        <button className="icon-btn" aria-label={d.play} onClick={() => play(it.id)}>
                          ▶
                        </button>
                        <button className="icon-btn" aria-label={d.deleteClip} onClick={() => remove(it.id)}>
                          ✕
                        </button>
                      </>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </>
  );
}
