'use client';
import { setSpeed, useSpeed } from '@/lib/audio-speed';
import { stopAudio } from '@/lib/audio';

/** Switches every voice in the app between normal speed and slow, clear speed. */
export default function SpeedToggle({ slowLabel, normalLabel }: { slowLabel: string; normalLabel: string }) {
  const speed = useSpeed();
  const slow = speed === 'slow';
  const label = slow ? slowLabel : normalLabel;
  return (
    <button
      type="button"
      className={`speed-btn${slow ? ' on' : ''}`}
      aria-pressed={slow}
      aria-label={label}
      title={label}
      onClick={() => {
        stopAudio();
        setSpeed(slow ? 'normal' : 'slow');
      }}
    >
      <span aria-hidden="true">{slow ? '🐢' : '🔊'}</span>
      <span className="speed-value" dir="ltr">{slow ? '0.75×' : '1×'}</span>
    </button>
  );
}
