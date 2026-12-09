-- Per-account switch that opens every lesson (for testers and teachers).
-- Like is_admin, only the SQL editor can set it; the app can't.
alter table public.profiles add column if not exists unlock_all boolean not null default false;

create or replace function public.protect_profile_columns() returns trigger
language plpgsql set search_path = '' as $$
begin
  if auth.uid() is not null then
    if tg_op = 'INSERT' then
      new.is_admin := false;
      new.username := null;
      new.unlock_all := false;
    else
      new.is_admin := old.is_admin;
      new.username := old.username;
      new.unlock_all := old.unlock_all;
    end if;
  end if;
  return new;
end;
$$;
