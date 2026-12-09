-- Admin tools: content error reports, learner overview, lesson difficulty.

-- "Report a mistake" on any word, sentence or letter. Anyone may send one
-- (signed in or not); only admins can read, resolve or delete them.
create table public.content_reports (
  id bigint generated always as identity primary key,
  item_id text not null check (char_length(item_id) between 1 and 200),
  page text check (char_length(page) <= 300),
  note text check (char_length(note) <= 1000),
  locale text check (char_length(locale) <= 5),
  user_id uuid default auth.uid() references auth.users (id) on delete set null,
  resolved boolean not null default false,
  created_at timestamptz not null default now()
);
create index content_reports_open_idx on public.content_reports (resolved, created_at desc);
alter table public.content_reports enable row level security;

create policy "anyone reports" on public.content_reports
  for insert to anon, authenticated
  with check (resolved = false and (user_id is null or user_id = (select auth.uid())));
create policy "admin reads reports" on public.content_reports
  for select to authenticated using ((select public.is_admin()));
create policy "admin resolves reports" on public.content_reports
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "admin deletes reports" on public.content_reports
  for delete to authenticated using ((select public.is_admin()));
grant insert on public.content_reports to anon, authenticated;
grant select, update, delete on public.content_reports to authenticated;

-- One row per learner for the admin table. Email lives in auth.users, which
-- the app can't read, so this runs as definer and checks is_admin() first.
create function public.admin_learners()
returns table (
  id uuid, email text, username text, is_admin boolean, created_at timestamptz,
  last_sign_in_at timestamptz, lessons int, avg_score int, last_lesson text,
  last_activity timestamptz, points int, active_days int
)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then
    raise exception 'admins only';
  end if;
  return query
  select u.id, u.email::text, p.username, p.is_admin, u.created_at, u.last_sign_in_at,
    coalesce(g.n, 0)::int, g.avg::int, g.last_id, g.last_at,
    coalesce((select sum(v::int) from jsonb_each_text(p.xp) as x(k, v)), 0)::int,
    coalesce((select count(*) from jsonb_object_keys(p.xp)), 0)::int
  from auth.users u
  left join public.profiles p on p.id = u.id
  left join lateral (
    select count(*) as n, round(avg(up.best_score)) as avg,
      (array_agg(up.lesson_id order by up.completed_at desc))[1] as last_id,
      max(up.completed_at) as last_at
    from public.user_progress up where up.user_id = u.id
  ) g on true
  order by coalesce(g.last_at, u.last_sign_in_at, u.created_at) desc;
end;
$$;
revoke execute on function public.admin_learners() from public, anon;
grant execute on function public.admin_learners() to authenticated;

-- Per lesson: how many finished it and the average best score (lowest first = hardest).
create function public.admin_lesson_stats()
returns table (lesson_id text, learners int, avg_score int, low_scores int)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then
    raise exception 'admins only';
  end if;
  return query
  select up.lesson_id, count(*)::int, round(avg(up.best_score))::int,
    count(*) filter (where up.best_score < 70)::int
  from public.user_progress up
  group by up.lesson_id
  order by avg(up.best_score) asc, count(*) desc;
end;
$$;
revoke execute on function public.admin_lesson_stats() from public, anon;
grant execute on function public.admin_lesson_stats() to authenticated;
