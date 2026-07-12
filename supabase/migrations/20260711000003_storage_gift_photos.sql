insert into storage.buckets (id, name, public)
values ('gift-photos', 'gift-photos', true)
on conflict (id) do update set public = true;

-- Admin can upload gift photos
create policy "Admin pode fazer upload de fotos de presentes"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'gift-photos');

-- Admin can update their own photos
create policy "Admin pode atualizar suas fotos"
  on storage.objects for update to authenticated
  using (bucket_id = 'gift-photos' and owner = auth.uid());

-- Admin can delete their own photos
create policy "Admin pode deletar suas fotos"
  on storage.objects for delete to authenticated
  using (bucket_id = 'gift-photos' and owner = auth.uid());

-- Public can read (anonymous guests see the gift photos)
create policy "Público pode ler fotos de presentes"
  on storage.objects for select
  using (bucket_id = 'gift-photos');
