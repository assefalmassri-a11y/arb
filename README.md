# عربي معي · Arabic With Me

Learn Modern Standard Arabic (Fusha) from zero. A website and installable web app (PWA) in English, Swedish, Arabic, German, French, Russian and Ukrainian.

## What's in it

- Landing page, lesson path, lesson player, alphabet page and spaced review.
- Learn to read (`/<lang>/read/`): 12 steps from a letter with a vowel mark to speaking and reading unvowelled text (short vowels, long vowels, sukūn, shadda, tanwīn, al- and the sun letters, hamza, ة and ى, words split into syllables, sentences, everyday sentences to say aloud, reading without vowel marks). Every item is listed with its audio, its reading in Latin letters, its syllables and why it is read that way; words and sentences have a 🎤 button that checks the learner's pronunciation (`PronounceCheck`). Each step ends with a short check ("how is this read?", listening, and for the speaking step "how do you say this?"). It links to the alphabet and writing practice before, and to the stories after. Progress id `read-<step>`.
- Vowel marks mode (`lib/marks.ts`, the حركات button in the header): beginners see Arabic without vowel marks (the default); finishing lesson 11 (Vowel marks) switches to the advanced mode with full marks once, and the button switches either way. `components/MarksMode.tsx` removes the marks from the page's text only (answers, audio and checks still use the full text). Parts that teach the marks keep them (`data-marks`): Learn to read, the vowel-marks lesson and the letter sound chips.
- Short stories in Fusha with audio: every word can be tapped for its meaning (`/<lang>/stories/`).
- Practice area (`/<lang>/practice/`): short grammar topics (masculine/feminine, pronoun endings, sun and moon letters, dual and plural), 12 common verbs conjugated in the past and present with a drill, and numbers 1–100, telling the time, days and months with generated drills.
- Dictation (`/<lang>/dictation/`): hear a word and write it with an on-screen Arabic keyboard (vowel marks optional). "My mistakes" (`/<lang>/mistakes/`) lists every word answered wrong in lessons, review or dictation until it is answered right twice.
- Pronunciation check (`/<lang>/pronounce/`, and a 🎤 button on every "Say it out loud" lesson step): the browser's speech recognition (Web Speech API, `ar-SA`) writes down what the learner said and it is compared with the word, ignoring vowel marks and hamza/tāʾ marbūṭa spelling. Works in Chrome, Edge, Samsung Internet and Safari; Firefox shows a fallback message. Misses are not added to "My mistakes".
- Badges (`/<lang>/badges/`): 23 badges for finishing levels, streaks (3/7/30 days), words learned (25/100/200), points, stories, grammar, dictation and writing. They are worked out from the saved progress (no extra table, so they follow the account), kept once earned on the device (`awm-badges-v1`), and a note pops up when a new one is earned.
- Levels (`lib/levels.ts`): the path is split into 3 levels, each ending with a 15-question test. Scoring 80% or more unlocks the next level and gives a printable certificate (`/<lang>/certificate/<n>/`). Accounts with all lessons unlocked skip the gate.
- Letter writing practice: draw each letter with a finger or mouse, trace it first, then from memory; the drawing is checked against the letter's shape (`/<lang>/write/`).
- 30 lessons: greetings, the 28 letters, pronouns, vowel marks, numbers to 100, everyday vocabulary, market, restaurant, directions, verbs and a final review.
- Exercises: learn cards, short dialogues, multiple choice both ways, match the pairs, letter sounds.
- Missed questions come back at the end of the lesson; missed words come back in review.
- Progress is saved on the device. With Supabase configured, learners can sign in by email link (or username and password), sync across devices and delete their account.
- Installs like an app (install button on Android/desktop, Share → Add to Home Screen on iPhone) and works with no internet: the learner's language pages and all audio are saved on the first visit. Progress made offline syncs when the connection comes back.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

The build is a static export (`out/`), so it can be hosted on any static host (Cloudflare Pages, Netlify, Vercel, GitHub Pages).

### Offline

`npm run build` runs `scripts/sw-precache.mjs` afterwards. It lists every built file with a short content hash inside `out/sw.js`, so new pages and audio are cached automatically and only changed files are downloaded after a deploy. The worker (`public/sw.js`) caches the app code on install, then the current language's pages and all audio when a page asks (`lib/offline.ts`). Each download is checked against its SHA-256 hash and fetched with a `?v=` query, so a stale copy from the GitHub Pages CDN is never saved as the new version. A new version takes over as soon as it is saved; old app code is kept for 7 days so pages still open on the old version keep working, and the install card offers an Update button to reload. The service worker only runs in production builds (`npm run build && npm start`).

If the app still fails to load (for example a code file is missing), `lib/recover.ts` clears the offline copy and reloads once per session; after that `components/CrashScreen.tsx` (used by `app/global-error.tsx` and `app/[locale]/error.tsx`) shows a Try again / Refresh the app screen instead of a blank error page. Progress and settings are kept.

## Supabase (optional)

1. Create a Supabase project.
2. Run the files in `supabase/migrations/` in order (SQL editor or `supabase db push`).
3. Copy `.env.example` to `.env.local` and fill in the project URL and publishable key.
4. In Supabase Auth settings, add your site URL to the redirect URLs.

Without these settings the app runs in device-only mode and the sign-in box is hidden.

### Admin and username accounts

An account can have a username instead of an email: Supabase stores it as `<username>@arabic-with-me.local` (see `lib/auth.ts`), and the sign-in box has a "username and password" option. Admins (`profiles.is_admin`) see an overview of all learners; row-level security lets them read, not change, everyone's rows. Only the SQL editor can set `is_admin` or `username`; a trigger blocks it through the app. Any signed-in user can change their password from the account box.

Signed-in learners can open every lesson; without an account lessons unlock one by one. (`profiles.unlock_all` is no longer used.)

To make another admin, create the user in Supabase Auth (Dashboard → Authentication → Add user, email `<name>@arabic-with-me.local`, auto-confirm), then run:

```sql
update public.profiles set is_admin = true, username = '<name>'
where id = (select id from auth.users where email = '<name>@arabic-with-me.local');
```

## Where things are

| Path | What |
|---|---|
| `lib/lessons.ts` | Lesson order; lessons 1–10 content |
| `lib/lessons-level1.ts` | Lessons 11–30 content |
| `lib/lessons-life.ts` | Real-life dialogue lessons (taxi, neighbours…) |
| `lib/lesson-helpers.ts` | Shared builders for lesson content |
| `lib/alphabet.ts` | 28 letters, shapes, Latin spelling guide |
| `lib/letter-examples.ts` | Example word for each letter position |
| `lib/reading.ts` | Learn to read: the steps, their items and explanations; UI text in `lib/i18n-reading.ts`, de/fr/ru/uk in `lib/translations/reading/` |
| `lib/marks.ts` | Vowel marks on/off for the whole site, and the switch after lesson 11 |
| `lib/stories.ts` | Short stories: sentences, translations, word glossary |
| `lib/tracing.ts` | Writing practice: draws the letter and checks a drawing against it |
| `lib/exercises.ts` | Builds the exercise steps for a lesson |
| `lib/grammar.ts` | Practice topics: rules, vowelled examples, exercises |
| `lib/grammar-guide.ts` | Step-by-step explanations per topic (and verbs), with examples |
| `lib/verbs.ts` | Verbs and the past/present conjugation builder |
| `lib/numbers.ts` | Numbers 1–100 and clock times in words |
| `lib/levels.ts` | Levels, level tests and what they unlock |
| `lib/badges.ts` | Badge list and how each is earned (from progress); text in `lib/i18n-badges.ts` |
| `lib/dictation.ts` | Dictation word choice, spelling check, keyboard rows |
| `lib/pronounce.ts` | Speech recognition wrapper, pronunciation scoring, drill word choice |
| `lib/quiz.ts` | Builds Practice questions (topics, verb, number and time drills) |
| `lib/i18n-practice.ts` | Interface text for the Practice area (all 7 languages) |
| `lib/progress.ts` | Local progress, spaced-review schedule, points and streak |
| `lib/audio.ts`, `public/audio/` | Recorded audio (see `docs/AUDIO.md`) |
| `lib/sync.ts` | Supabase sync |
| `lib/auth.ts` | Username sign-in (internal address) |
| `lib/i18n.ts`, `lib/i18n-extra.ts` | Interface text (en, sv, ar, de, fr, ru, uk) |
| `lib/translations/` | Lesson translations for de, fr, ru, uk, keyed by the English text (`practice/` for the Practice area) |
| `docs/plan/` | Original project plan |
| `docs/PLAN-CHANGES.md` | What changed from the plan and why |
| `docs/AUDIO.md` | How to record and publish the audio |
| `lib/offline.ts`, `public/sw.js`, `scripts/sw-precache.mjs` | Install button, offline caching and update prompt |
| `lib/recover.ts`, `components/CrashScreen.tsx`, `app/global-error.tsx`, `app/[locale]/error.tsx` | Recovering from a crash instead of a blank error page |

Content is a draft. It needs review by an Arabic teacher before publishing, and audio is recorded through the recording page (`docs/AUDIO.md`).
