'use client';
import { useState } from 'react';
import { playAudio, useCanPlay } from '@/lib/audio';
import { letterSounds } from '@/lib/letter-sounds';
import type { Letter } from '@/lib/alphabet';

/**
 * How the letter itself sounds (not its name): four tappable syllables,
 * e.g. بَ بِ بُ أَبْ. Each plays its own recording at the chosen speed.
 */
export default function LetterSounds({ letter, label }: { letter: Letter; label: string }) {
  const sounds = letterSounds(letter);
  const ok = useCanPlay(sounds[0].id);
  const [playing, setPlaying] = useState<string | null>(null);
  if (!ok) return null;
  return (
    <div className="letter-sounds" role="group" aria-label={label} data-marks>
      <span className="small muted">🔊 {label}</span>
      <div className="sound-chips">
        {sounds.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`sound-chip ${playing === s.id ? 'playing' : ''}`}
            aria-label={`${label}: ${s.latin}`}
            onClick={async () => {
              setPlaying(s.id);
              try {
                await playAudio(s.id, s.spoken);
              } finally {
                setTimeout(() => setPlaying((p) => (p === s.id ? null : p)), 300);
              }
            }}
          >
            <span className="ar" lang="ar">{s.ar}</span>
            <span className="latin-inline">{s.latin}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
