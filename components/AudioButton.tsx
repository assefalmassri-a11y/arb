'use client';
import { useState } from 'react';
import { hasAudio, playAudio } from '@/lib/audio';

/** A small 🔊 button; renders nothing until a recording exists for this id. */
export default function AudioButton({ id, label, big = false }: { id: string; label: string; big?: boolean }) {
  const [playing, setPlaying] = useState(false);
  if (!hasAudio(id)) return null;
  return (
    <button
      type="button"
      className={`audio-btn ${big ? 'big' : ''} ${playing ? 'playing' : ''}`}
      aria-label={label}
      title={label}
      onClick={async () => {
        setPlaying(true);
        try {
          await playAudio(id);
        } finally {
          setTimeout(() => setPlaying(false), 400);
        }
      }}
    >
      🔊
    </button>
  );
}
