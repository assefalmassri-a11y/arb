'use client';
import { useEffect, useState } from 'react';
import manifest from './audio-manifest.json';
import { BASE } from './base';
import type { Word } from './lessons';
import { getSpeed, PLAYBACK_RATE, SPEECH_RATE } from './audio-speed';

/**
 * Audio for words and dialogue lines.
 * 1. A real recording in public/audio/<id>.<ext> (listed in the manifest that
 *    scripts/audio-manifest.mjs builds before each build). Always preferred.
 * 2. Otherwise the device's own Arabic voice (Web Speech API), which speaks
 *    Modern Standard Arabic. Free and offline, quality depends on the device.
 * Word ids are the word's id; dialogue lines are "<lessonId>.d<index>".
 */
const FILES = manifest as Record<string, string>;

export const lineAudioId = (lessonId: string, i: number) => `${lessonId}.d${i}`;

export function hasRecording(id: string) {
  return id in FILES;
}

export function audioUrl(id: string): string | null {
  return FILES[id] ? `${BASE}/audio/${FILES[id]}` : null;
}

/* ---------- Device voice ---------- */

let voice: SpeechSynthesisVoice | null = null;
const listeners = new Set<() => void>();

function pickVoice() {
  if (typeof speechSynthesis === 'undefined') return;
  const ar = speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('ar'));
  // Prefer a local (offline) voice, then any Arabic voice.
  voice = ar.find((v) => v.localService) ?? ar[0] ?? null;
  listeners.forEach((f) => f());
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  pickVoice();
  speechSynthesis.addEventListener('voiceschanged', pickVoice);
}

export function hasDeviceVoice() {
  return voice !== null;
}

/** True when something can be played for this id right now. */
export function canPlay(id: string) {
  return hasRecording(id) || hasDeviceVoice();
}

/** React hook version of canPlay that updates when the device's voices load. Always false on the server. */
export function useCanPlay(id: string) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const update = () => setOk(canPlay(id));
    update();
    listeners.add(update);
    return () => {
      listeners.delete(update);
    };
  }, [id]);
  return ok;
}

/** What the device voice should read: letter names for letters, and "a / b" forms read as "a، b". */
export function spokenText(word: Pick<Word, 'ar' | 'letter'>) {
  return word.letter ? word.letter.name : word.ar;
}

function clean(text: string) {
  return text.replace(/\s*\/\s*/g, '، ').replace(/…/g, '').replace(/[٠-٩]/g, '').trim();
}

function speak(text: string) {
  return new Promise<void>((resolve) => {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(clean(text));
    if (voice) {
      u.voice = voice;
      u.lang = voice.lang;
    } else u.lang = 'ar';
    u.rate = SPEECH_RATE[getSpeed()];
    u.onend = () => resolve();
    u.onerror = () => resolve();
    speechSynthesis.speak(u);
  });
}

/* ---------- Playback ---------- */

let current: HTMLAudioElement | null = null;

/** Stops whatever is playing. */
export function stopAudio() {
  current?.pause();
  if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel();
}

/**
 * Plays the recording for id, or reads `text` with the device voice.
 * With `untilEnd` it resolves when playback ends or is stopped, not when it starts.
 */
export async function playAudio(id: string, text: string, untilEnd = false) {
  stopAudio();
  const url = audioUrl(id);
  if (!url) {
    if (hasDeviceVoice()) await speak(text);
    return;
  }
  // Fetched as a whole file so the offline cache can keep it.
  const res = await fetch(url);
  const src = URL.createObjectURL(await res.blob());
  const audio = new Audio(src);
  // Slow speed keeps the pitch so the voice still sounds natural.
  audio.preservesPitch = true;
  audio.playbackRate = PLAYBACK_RATE[getSpeed()];
  current = audio;
  const finished = new Promise<void>((resolve) => {
    audio.onended = () => {
      URL.revokeObjectURL(src);
      resolve();
    };
    audio.onpause = () => resolve();
  });
  await audio.play();
  if (untilEnd) await finished;
}
