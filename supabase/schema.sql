-- CV Builder — Supabase schema
-- Run once in the Supabase SQL editor after creating a project.

create extension if not exists "pgcrypto";

create table if not exists public.cvs (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  title       text not null default 'Untitled CV',
  data        jsonb not null default '{}'::jsonb,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists cvs_user_updated_idx on public.cvs(user_id, updated_at desc);

alter table public.cvs enable row level security;

drop policy if exists "own cvs select" on public.cvs;
drop policy if exists "own cvs insert" on public.cvs;
drop policy if exists "own cvs update" on public.cvs;
drop policy if exists "own cvs delete" on public.cvs;

create policy "own cvs select" on public.cvs for select using (auth.uid() = user_id);
create policy "own cvs insert" on public.cvs for insert with check (auth.uid() = user_id);
create policy "own cvs update" on public.cvs for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own cvs delete" on public.cvs for delete using (auth.uid() = user_id);

-- keep updated_at fresh even if a client forgets to set it
create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

drop trigger if exists cvs_touch on public.cvs;
create trigger cvs_touch before update on public.cvs
  for each row execute function public.touch_updated_at();
