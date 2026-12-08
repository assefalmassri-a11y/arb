-- Points per day ({"2026-12-08": 34, ...}) for streaks across devices,
-- and allow the four new interface languages.
alter table public.profiles add column if not exists xp jsonb not null default '{}'::jsonb;
alter table public.profiles drop constraint if exists profiles_locale_check;
alter table public.profiles add constraint profiles_locale_check
  check (locale in ('en', 'sv', 'ar', 'de', 'fr', 'ru', 'uk'));
