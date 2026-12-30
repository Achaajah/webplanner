create table public.notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  title text not null default '' check (length(title) <= 120),
  content text not null default '' check (length(content) <= 20000),
  pinned boolean not null default false,
  updated_at timestamptz not null default now()
);

alter table public.notes enable row level security;
create policy "milik sendiri" on public.notes for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
grant select, insert, update, delete on public.notes to authenticated;
