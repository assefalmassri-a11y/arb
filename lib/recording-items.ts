import { LESSONS } from './lessons';
import { lineAudioId } from './audio';
import { letterExampleItems } from './letter-examples';

/** The list the recording page works through. */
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
  }).concat({ lessonId: 'letter-examples', number: LESSONS.length + 1, title: 'Letter examples', items: letterExampleItems() });
}
