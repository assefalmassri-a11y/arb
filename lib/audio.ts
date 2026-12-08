'use client';
import manifest from './audio-manifest.json';
import { BASE } from './base';
import { LESSONS } from './lessons';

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

export type RecordItem = { id: string; ar: string; latin: string; en: string };
export type RecordGroup = { lessonId: string; number: number; title: string; items: RecordItem[] };

/** Everything that can have audio, grouped by lesson, each id once. */
export function recordingGroups(): RecordGroup[] {
  const seen = new Set<string>();
  return LESSONS.map((l) => {
    const items: RecordItem[] = [];
    for (const w of l.words) {
      if (seen.has(w.id)) continue;
      seen.add(w.id);
      items.push({ id: w.id, ar: w.letter ? `${w.letter.char} (${w.letter.name})` : w.ar, latin: w.latin, en: w.en });
    }
    (l.dialogue ?? []).forEach((d, i) => items.push({ id: lineAudioId(l.id, i), ar: d.ar, latin: d.latin, en: d.en }));
    return { lessonId: l.id, number: l.number, title: l.title.en, items };
  });
}
