-- Run once in Supabase Dashboard -> SQL Editor -> New query.
-- This table stores one private app-state document per signed-in user.
create table if not exists public.fandian_user_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.fandian_user_data enable row level security;
revoke all on table public.fandian_user_data from anon;
grant select, insert, update, delete on table public.fandian_user_data to authenticated;

drop policy if exists fandian_user_data_select_own on public.fandian_user_data;
create policy fandian_user_data_select_own
  on public.fandian_user_data for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists fandian_user_data_insert_own on public.fandian_user_data;
create policy fandian_user_data_insert_own
  on public.fandian_user_data for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists fandian_user_data_update_own on public.fandian_user_data;
create policy fandian_user_data_update_own
  on public.fandian_user_data for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists fandian_user_data_delete_own on public.fandian_user_data;
create policy fandian_user_data_delete_own
  on public.fandian_user_data for delete to authenticated
  using ((select auth.uid()) = user_id);

create or replace function public.fandian_set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = pg_catalog.now();
  return new;
end;
$$;

drop trigger if exists fandian_user_data_updated_at on public.fandian_user_data;
create trigger fandian_user_data_updated_at
  before update on public.fandian_user_data
  for each row execute function public.fandian_set_updated_at();
