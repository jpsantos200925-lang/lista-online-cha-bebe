create table if not exists gifts (
  id                 uuid primary key default gen_random_uuid(),
  user_id            uuid not null references auth.users(id) on delete cascade default auth.uid(),
  name               text not null,
  photo_url          text,
  total_quantity     integer not null check (total_quantity > 0),
  remaining_quantity integer not null check (remaining_quantity >= 0),
  created_at         timestamptz not null default now()
);

create index if not exists gifts_user_id_idx on gifts(user_id);

alter table gifts enable row level security;

-- Public (anon) can read the catalog
create policy "Público lê o catálogo de presentes"
  on gifts for select
  using (true);

-- Only the owning admin manages their gifts
create policy "Admin cria seus presentes"
  on gifts for insert to authenticated
  with check (user_id = auth.uid());

create policy "Admin edita seus presentes"
  on gifts for update to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy "Admin deleta seus presentes"
  on gifts for delete to authenticated
  using (user_id = auth.uid());

alter table gifts replica identity full;

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and tablename = 'gifts'
  ) then
    alter publication supabase_realtime add table gifts;
  end if;
end $$;
