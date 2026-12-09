# عربي معي · Arabic With Me

Learn Modern Standard Arabic (Fusha) from zero. A website and installable web app (PWA) in English, Swedish, Arabic, German, French, Russian and Ukrainian.

## What's in it

- Landing page, lesson path, lesson player, alphabet page and spaced review.
- Short stories in Fusha with audio: every word can be tapped for its meaning (`/<lang>/stories/`).
- Letter writing practice: draw each letter with a finger or mouse, trace it first, then from memory; the drawing is checked against the letter's shape (`/<lang>/write/`).
- 30 lessons: greetings, the 28 letters, pronouns, vowel marks, numbers to 100, everyday vocabulary, market, restaurant, directions, verbs and a final review.
- Exercises: learn cards, short dialogues, multiple choice both ways, match the pairs, letter sounds.
- Missed questions come back at the end of the lesson; missed words come back in review.
- Progress is saved on the device. With Supabase configured, learners can sign in by email link, sync across devices and delete their account.
- Works offline after the first visit (service worker) and can be added to the home screen.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

The build is a static export (`out/`), so it can be hosted on any static host (Cloudflare Pages, Netlify, Vercel, GitHub Pages).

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
| `lib/tracing.ts` | Writing practice: draws the letter and checks a drawing against it |
| `lib/exercises.ts` | Builds the exercise steps for a lesson |
| `lib/progress.ts` | Local progress, spaced-review schedule, points and streak |
| `lib/audio.ts`, `public/audio/` | Recorded audio (see `docs/AUDIO.md`) |
| `lib/sync.ts` | Supabase sync |
| `lib/i18n.ts`, `lib/i18n-extra.ts` | Interface text (en, sv, ar, de, fr, ru, uk) |
| `lib/translations/` | Lesson translations for de, fr, ru, uk, keyed by the English text |
| `docs/plan/` | Original project plan |
| `docs/PLAN-CHANGES.md` | What changed from the plan and why |
| `docs/AUDIO.md` | How to record and publish the audio |

Content is a draft. It needs review by an Arabic teacher before publishing, and audio is recorded through the recording page (`docs/AUDIO.md`).
