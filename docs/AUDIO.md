# Audio (Damascene recordings)

Every word and every dialogue line can have a real recording. Until it has
one, the 🔊 button reads it with the device's own Arabic voice (Web Speech
API). That voice speaks Modern Standard Arabic, not Damascene, and quality
depends on the phone or computer; devices with no Arabic voice show no button.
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

## Where audio is used

- 🔊 on word cards, letter cards and dialogue lines.
- **Listening** ("What did you hear?"): up to 3 per lesson, for words that
  have a recording or when the device has an Arabic voice.
- **Speaking**: one word per phrase lesson. The learner records themselves
  and plays it next to the Syrian recording (or the Latin spelling when there
  is none yet). Self-check only, never scored, and can be skipped.
