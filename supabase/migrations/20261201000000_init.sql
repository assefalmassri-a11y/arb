-- Arabic With Me: learner accounts and progress.
-- Lesson content lives in the app (lib/lessons.ts) for now; a content CMS comes later.

-- One profile per auth user. Adults only in this phase (no child accounts yet).
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  locale text not null default 'en' check (locale in ('en', 'sv', 'ar')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Best result per lesson.
create table public.user_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  lesson_id text not null,
  best_score smallint not null check (best_score between 0 and 100),
  completed_at timestamptz not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

-- Spaced-review schedule per word or letter.
create table public.review_items (
  user_id uuid not null references auth.users (id) on delete cascade,
  item_id text not null,
  stage smallint not null check (stage between 0 and 10),
  due_at timestamptz not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, item_id)
);
create index review_items_due_idx on public.review_items (user_id, due_at);

alter table public.profiles enable row level security;
alter table public.user_progress enable row level security;
alter table public.review_items enable row level security;

-- Each learner can only see and change their own rows.
create policy "own profile" on public.profiles
  for all to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy "own progress" on public.user_progress
  for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own reviews" on public.review_items
  for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Create a profile automatically on sign-up.
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id) values (new.id) on conflict do nothing;
  return new;
end;
$$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
