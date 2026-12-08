'use client';
import { useState } from 'react';
import { playAudio, useCanPlay } from '@/lib/audio';

/**
 * A 🔊 button: plays the recording for this id, or the device's Arabic voice
 * reading `text`. Renders nothing when neither is available.
 */
export default function AudioButton({ id, text, label, big = false }: { id: string; text: string; label: string; big?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const ok = useCanPlay(id);
  if (!ok) return null;
  return (
    <button
      type="button"
      className={`audio-btn ${big ? 'big' : ''} ${playing ? 'playing' : ''}`}
      aria-label={label}
      title={label}
      onClick={async () => {
        setPlaying(true);
        try {
          await playAudio(id, text);
        } finally {
          setTimeout(() => setPlaying(false), 300);
        }
      }}
    >
      🔊
    </button>
  );
}
