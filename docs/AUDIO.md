# Audio (Fusha recordings)

Every word and every dialogue line can have a real recording. Until it has
one, the 🔊 button reads it with the device's own Arabic voice (Web Speech
API). Quality depends on the phone or computer; devices with no Arabic voice show no button.
A recording always wins over the device voice.

## Recording

1. Open the recording page (not in the menu): `/<language>/record/`,
   e.g. https://assefalmassri-a11y.github.io/arb/ar/record/
2. Allow the microphone. Press **Record**, say the word naturally, press **Stop**.
   It plays back straight away; record again to replace it.
3. Recordings stay in that browser (IndexedDB), so you can stop and continue later.
4. Press **Download all (zip)**.

Tips: a quiet room, phone or headset mic, about 20 cm away, normal speed.

## Publishing

1. Unzip and add the files to `public/audio/` (on GitHub: open the folder,
   **Add file → Upload files**, commit to `main`).
2. The site rebuilds. `scripts/audio-manifest.mjs` runs before the build and
   lists the files in `lib/audio-manifest.json`, so a 🔊 button appears for
   every word that has a file. Words without one still show "audio coming soon".

File names are ids: a word's id (`marhaba.webm`) or a dialogue line
(`l-taxi.d0.webm` = first line of the taxi dialogue). Any of
mp3 / m4a / webm / ogg / wav works.

Recordings are cached for offline use by the service worker.

## Generated voice (ElevenLabs)

The current files in `public/audio/` are AI-generated Modern Standard Arabic,
voice "Rawi – Calm & Clear Fusha Narrator", model `eleven_multilingual_v2`.
A human recording with the same id replaces one simply by uploading it
(delete the old `.mp3` if the new file has another extension).

To generate again (for example after adding lessons):

1. Dump the items with `lib/recording-items.ts` (`recordingGroups()`, flattened)
   to a JSON file and run `node scripts/tts/prepare.mjs <items.json>`. It writes
   `scripts/tts/batches.json`: 25 items per batch, each batch one text prompt.
   `scripts/tts/overrides.json` holds what the voice should say when it differs
   from the text shown (vowel marks such as كتابُكَ; letters say their name, then
   their sound with fatḥa: "باء، بَا"; marks say their name, then an example).
   Story sentences are generated the same way (ids `story-…`); `«»` quotes are
   dropped from the spoken text.
   Add an id regex to redo only some items: `prepare.mjs <items.json> '^(letter|m)-'`.
2. Generate each batch's `prompt` as one recording and note its download link
   and word timestamps.
3. Commit `scripts/tts/jobs.json` (`[{ "url", "words": [[start, end], ...] }]`,
   one entry per batch) to a branch other than `main`. The **Import generated audio**
   workflow cuts each batch at the quietest point between items
   (`scripts/tts/import.mjs`), writes `public/audio/<id>.mp3`, rebuilds the
   manifest, removes `jobs.json` and commits to that branch.

## Where audio is used

- 🔊 on word cards, letter cards, dialogue lines and the example words on the
  letters page (`ex-<latin>`, e.g. `ex-halib.mp3`).
- **How it sounds** on each letter card: four tappable syllables with the
  three short vowels and sukūn, e.g. بَ بِ بُ أَبْ (`lib/letter-sounds.ts`,
  `components/LetterSounds.tsx`). Ids `snd-<key>-<a|i|u|0>`, e.g. `snd-b-a.mp3`.
  Alif uses hamza (أَ إِ أُ) and shows long ā in بَا; و and ي with sukūn give aw / ay.
  The voice reads a lone بَ as the letter's name, so these clips are generated
  from بَا بِي بُو (`spoken` in `lib/letter-sounds.ts`); the same goes for the
  sound after each letter's name ("باء، بَا").
  Use `letterSoundId(char, vowel)` to play one from other pages.
- 🔊 on every story sentence, and **Play the story** reads them in turn
  (`<storyId>.s<index>`, e.g. `story-market.s0.mp3`). A tapped word in a story
  is read by the device voice (no file).
- Practice area: every example line on a grammar, numbers, time, days or
  months page (`gr-<topic>.e<index>`, e.g. `gr-days.e0.mp3`) and each verb's
  dictionary form on its page (`vb-<id>.head`, e.g. `vb-katab.head.mp3`).
  Conjugated verb forms (`vb-<id>.<tense>.<person>`), drill numbers
  (`num-<n>`) and drill times (`time-<h>-<m>`) still use the device voice:
  about 7,000 characters, more than the free monthly ElevenLabs quota.
- **Listening** ("What did you hear?"): up to 3 per lesson, for words that
  have a recording or when the device has an Arabic voice.
- **Speaking**: one word per phrase lesson. The learner records themselves
  and plays it next to the recording (or the Latin spelling when there
  is none yet). Self-check only, never scored, and can be skipped.

## Learn to read

`lib/reading.ts` reuses a recording whenever the exact text already has one:
letter sounds (`snd-…`), grammar examples (`gr-…`), story sentences
(`story-…`) and unvowelled lesson words (`rw-…` and others). The other items
(ids `rd-<step>.<i>`, about 70 words and sentences) use the device voice until they are recorded or generated;
they are listed on the recording page under "Learn to read".
