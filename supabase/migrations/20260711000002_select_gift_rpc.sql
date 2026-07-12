-- Atomic gift selection RPC
-- UPDATE ... WHERE remaining_quantity > 0 RETURNING is atomic in Postgres (row-level lock during UPDATE).
-- Two concurrent guest requests for the last unit will serialize correctly; only one succeeds.
-- The client ALWAYS calls supabase.rpc('select_gift', {...}), never direct table updates.

create or replace function select_gift(
  p_gift_id uuid,
  p_guest_token uuid,
  p_guest_name text
) returns guest_selections
language plpgsql
security definer
set search_path = public
as $$
declare
  v_updated_gifts gifts;
  v_selection guest_selections;
begin
  -- Reject if this guest already has a selection (one gift each, definitive)
  if exists (select 1 from guest_selections where guest_token = p_guest_token) then
    raise exception 'guest_already_selected' using errcode = 'P0001';
  end if;

  -- Atomic decrement: only succeeds if remaining_quantity > 0.
  -- Row-level lock ensures serialization under concurrent requests.
  update gifts
     set remaining_quantity = remaining_quantity - 1
   where id = p_gift_id
     and remaining_quantity > 0
  returning * into v_updated_gifts;

  if not found then
    raise exception 'gift_unavailable' using errcode = 'P0002';
  end if;

  insert into guest_selections (guest_token, guest_name, gift_id)
  values (p_guest_token, p_guest_name, p_gift_id)
  returning * into v_selection;

  return v_selection;
end;
$$;

grant execute on function select_gift(uuid, uuid, text) to anon, authenticated;
