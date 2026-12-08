'use client';
import manifest from './audio-manifest.json';
import { BASE } from './base';

/**
 * Recorded audio. Files live in public/audio/<id>.<ext>; the manifest is built
 * from that folder before each build (scripts/audio-manifest.mjs).
 * Word ids are the word's id; dialogue lines are "<lessonId>.d<index>".
 */
const FILES = manifest as Record<string, string>;

export const lineAudioId = (lessonId: string, i: number) => `${lessonId}.d${i}`;

export function hasAudio(id: string) {
  return id in FILES;
}

export function audioUrl(id: string): string | null {
  return FILES[id] ? `${BASE}/audio/${FILES[id]}` : null;
}

let current: HTMLAudioElement | null = null;

/** Plays a recording. Fetched as a whole file so the offline cache can keep it. */
export async function playAudio(id: string) {
  const url = audioUrl(id);
  if (!url) return;
  const res = await fetch(url);
  const src = URL.createObjectURL(await res.blob());
  current?.pause();
  current = new Audio(src);
  current.onended = () => URL.revokeObjectURL(src);
  await current.play();
}
