-- ============================================================
-- Contact messages — jordanvillont.github.io
-- Run once: Supabase Dashboard → SQL Editor → New query →
-- paste this file → Run
-- ============================================================

create table if not exists public.contact_messages (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name       text not null,
  email      text not null,
  role       text,
  message    text not null,
  source     text not null default 'portfolio',
  status     text not null default 'new'
);

-- Row Level Security: anonymous visitors may ONLY insert rows.
-- No reads, updates, or deletes from the public site — you manage
-- records from the Supabase Dashboard (Table Editor) or with the
-- service role key in a private context.
alter table public.contact_messages enable row level security;

drop policy if exists "contact_anon_insert" on public.contact_messages;
create policy "contact_anon_insert"
  on public.contact_messages
  for insert
  to anon
  with check (
    char_length(name)    between 1 and 120
    and char_length(email) between 3 and 200
    and char_length(message) between 1 and 5000
  );

-- Useful indexes for managing the inbox
create index if not exists contact_messages_created_at_idx
  on public.contact_messages (created_at desc);
create index if not exists contact_messages_status_idx
  on public.contact_messages (status);
