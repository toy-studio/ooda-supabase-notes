-- Run this in your Supabase project's SQL editor (or via the Supabase CLI).
--
-- The anon key this app ships with is PUBLIC by design — security comes from
-- Row Level Security, not from hiding the key. These policies allow anonymous
-- read + insert so the demo works with just the anon key. Tighten them (e.g.
-- require auth, add per-user ownership) for anything real.

create table if not exists public.notes (
  id         bigint generated always as identity primary key,
  body       text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);

alter table public.notes enable row level security;

-- Anyone (anon role) can read every note.
drop policy if exists "anon can read notes" on public.notes;
create policy "anon can read notes"
  on public.notes for select
  to anon
  using (true);

-- Anyone (anon role) can insert a note.
drop policy if exists "anon can insert notes" on public.notes;
create policy "anon can insert notes"
  on public.notes for insert
  to anon
  with check (true);
