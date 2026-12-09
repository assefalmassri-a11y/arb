# عربي معي · Arabic With Me

Learn Modern Standard Arabic (Fusha) from zero. A website and installable web app (PWA) in English, Swedish, Arabic, German, French, Russian and Ukrainian.

## What's in it

- Landing page, lesson path, lesson player, alphabet page and spaced review.
- Short stories in Fusha with audio: every word can be tapped for its meaning (`/<lang>/stories/`).
- 30 lessons: greetings, the 28 letters, pronouns, vowel marks, numbers to 100, everyday vocabulary, market, restaurant, directions, verbs and a final review.
- Exercises: learn cards, short dialogues, multiple choice both ways, match the pairs, letter sounds.
- Missed questions come back at the end of the lesson; missed words come back in review.
- Progress is saved on the device. With Supabase configured, learners can sign in by email link, sync across devices and delete their account.
- Installs like an app (install button on Android/desktop, Share → Add to Home Screen on iPhone) and works with no internet: the learner's language pages and all audio are saved on the first visit. Progress made offline syncs when the connection comes back.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

The build is a static export (`out/`), so it can be hosted on any static host (Cloudflare Pages, Netlify, Vercel, GitHub Pages).

### Offline

`npm run build` runs `scripts/sw-precache.mjs` afterwards. It lists every built file with a short content hash inside `out/sw.js`, so new pages and audio are cached automatically and only changed files are downloaded after a deploy. The worker (`public/sw.js`) caches the app code on install, then the current language's pages and all audio when a page asks (`lib/offline.ts`). When a new version is ready, the install card offers an Update button. The service worker only runs in production builds (`npm run build && npm start`).

## Supabase (optional)

1. Create a Supabase project.
2. Run `supabase/migrations/20261201000000_init.sql` (SQL editor or `supabase db push`).
3. Copy `.env.example` to `.env.local` and fill in the project URL and publishable key.
4. In Supabase Auth settings, add your site URL to the redirect URLs.

Without these settings the app runs in device-only mode and the sign-in box is hidden.

## Where things are

| Path | What |
|---|---|
| `lib/lessons.ts` | Lesson order; lessons 1–10 content |
| `lib/lessons-level1.ts` | Lessons 11–30 content |
| `lib/lessons-life.ts` | Real-life dialogue lessons (taxi, neighbours…) |
| `lib/lesson-helpers.ts` | Shared builders for lesson content |
| `lib/alphabet.ts` | 28 letters, shapes, Latin spelling guide |
| `lib/letter-examples.ts` | Example word for each letter position |
| `lib/stories.ts` | Short stories: sentences, translations, word glossary |
| `lib/exercises.ts` | Builds the exercise steps for a lesson |
| `lib/progress.ts` | Local progress, spaced-review schedule, points and streak |
| `lib/audio.ts`, `public/audio/` | Recorded audio (see `docs/AUDIO.md`) |
| `lib/sync.ts` | Supabase sync |
| `lib/i18n.ts`, `lib/i18n-extra.ts` | Interface text (en, sv, ar, de, fr, ru, uk) |
| `lib/translations/` | Lesson translations for de, fr, ru, uk, keyed by the English text |
| `docs/plan/` | Original project plan |
| `docs/PLAN-CHANGES.md` | What changed from the plan and why |
| `docs/AUDIO.md` | How to record and publish the audio |
| `lib/offline.ts`, `public/sw.js`, `scripts/sw-precache.mjs` | Install button, offline caching and update prompt |

Content is a draft. It needs review by an Arabic teacher before publishing, and audio is recorded through the recording page (`docs/AUDIO.md`).
