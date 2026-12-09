-- Admin role. Admins sign in with a username (mapped to an internal address,
-- see lib/auth.ts) and can read every learner's profile and progress.
alter table public.profiles add column if not exists username text unique
  check (username ~ '^[a-z0-9_]{3,32}$');
alter table public.profiles add column if not exists is_admin boolean not null default false;

-- Learners can never make themselves admin or rename themselves through the API:
-- only the SQL editor / service role (no auth.uid()) can change these columns.
create function public.protect_profile_columns() returns trigger
language plpgsql set search_path = '' as $$
begin
  if auth.uid() is not null then
    if tg_op = 'INSERT' then
      new.is_admin := false;
      new.username := null;
    else
      new.is_admin := old.is_admin;
      new.username := old.username;
    end if;
  end if;
  return new;
end;
$$;
create trigger profiles_protect_columns
  before insert or update on public.profiles
  for each row execute function public.protect_profile_columns();

-- True when the signed-in user is an admin. SECURITY DEFINER so the policies
-- below can call it without recursing into the profiles policies.
create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce((select p.is_admin from public.profiles p where p.id = (select auth.uid())), false);
$$;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- Admins can read (not change) everyone's rows.
create policy "admin reads profiles" on public.profiles
  for select to authenticated using ((select public.is_admin()));
create policy "admin reads progress" on public.user_progress
  for select to authenticated using ((select public.is_admin()));
create policy "admin reads reviews" on public.review_items
  for select to authenticated using ((select public.is_admin()));
