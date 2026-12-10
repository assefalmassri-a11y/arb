import { LESSONS } from './lessons';
import { lineAudioId } from './audio';
import { letterExampleItems } from './letter-examples';
import { letterSoundItems } from './letter-sounds';
import { STORIES, storyLineId } from './stories';
import { readingRecordItems } from './reading';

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
  })
    .concat({ lessonId: 'letter-examples', number: LESSONS.length + 1, title: 'Letter examples', items: letterExampleItems() })
    .concat(
      STORIES.map((s, n) => ({
        lessonId: s.id,
        number: LESSONS.length + 2 + n,
        title: `Story: ${s.title.en}`,
        items: s.lines.map((l, i) => ({ id: storyLineId(s.id, i), ar: l.ar, latin: l.latin, en: l.en })),
      })),
    )
    .concat({ lessonId: 'letter-sounds', number: LESSONS.length + 2 + STORIES.length, title: 'Letter sounds', items: letterSoundItems() })
    .concat({ lessonId: 'reading', number: LESSONS.length + 3 + STORIES.length, title: 'Learn to read', items: readingRecordItems() });
}
