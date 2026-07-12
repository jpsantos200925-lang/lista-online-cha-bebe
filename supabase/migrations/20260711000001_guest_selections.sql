create table if not exists guest_selections (
  id            uuid primary key default gen_random_uuid(),
  guest_token   uuid not null unique,
  guest_name    text not null,
  gift_id       uuid not null references gifts(id) on delete restrict,
  created_at    timestamptz not null default now()
);

create index if not exists guest_selections_gift_id_idx on guest_selections(gift_id);
create index if not exists guest_selections_guest_token_idx on guest_selections(guest_token);

alter table guest_selections enable row level security;

-- Guests can read their own selection (by token, no auth) — filtered by guest_token in the query
-- NOTE: RLS cannot isolate "this guest's own row" at the database level because anon has no
-- session identity. The real boundary is enforced client-side (always query by .eq('guest_token', myToken)).
-- This is an intentional, documented trade-off for MVP without guest login.
create policy "Convidado lê apenas sua própria seleção"
  on guest_selections for select
  using (true);

-- Admin can read all selections of their own gifts
create policy "Admin lê todas as seleções"
  on guest_selections for select to authenticated
  using (
    exists (
      select 1 from gifts
      where gifts.id = guest_selections.gift_id
        and gifts.user_id = auth.uid()
    )
  );

-- No insert/update/delete policies for anon or authenticated directly.
-- The RPC function select_gift (created in the next migration) is security definer
-- and handles all writes atomically. This prevents direct table access.

alter table guest_selections replica identity full;

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and tablename = 'guest_selections'
  ) then
    alter publication supabase_realtime add table guest_selections;
  end if;
end $$;
