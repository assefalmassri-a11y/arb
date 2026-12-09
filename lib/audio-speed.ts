'use client';
import { useEffect, useState } from 'react';

/**
 * Voice speed for every recording and the device voice.
 * "slow" plays recordings at 0.75× with the pitch kept, so the voice stays
 * natural but each sound is clearer. The choice is remembered on this device.
 */
export type Speed = 'normal' | 'slow';

const KEY = 'awm-speed';
/** playbackRate for recordings. */
export const PLAYBACK_RATE: Record<Speed, number> = { normal: 1, slow: 0.75 };
/** SpeechSynthesisUtterance.rate for the device voice (its 1 is fast for learners). */
export const SPEECH_RATE: Record<Speed, number> = { normal: 0.85, slow: 0.6 };

let speed: Speed = 'normal';
const listeners = new Set<() => void>();

if (typeof window !== 'undefined') {
  try {
    if (localStorage.getItem(KEY) === 'slow') speed = 'slow';
  } catch {}
}

export function getSpeed(): Speed {
  return speed;
}

export function setSpeed(next: Speed) {
  speed = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {}
  listeners.forEach((f) => f());
}

/** React hook: the current speed, updated everywhere when it changes. Always "normal" on the server. */
export function useSpeed(): Speed {
  const [s, setS] = useState<Speed>('normal');
  useEffect(() => {
    const update = () => setS(speed);
    update();
    listeners.add(update);
    return () => {
      listeners.delete(update);
    };
  }, []);
  return s;
}
