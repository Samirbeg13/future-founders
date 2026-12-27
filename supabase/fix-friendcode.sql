-- Fix: friend codes (run once in SQL Editor)
create or replace function public.ff_register(p_fid text, p_nick text, p_card jsonb, p_findable boolean default true)
returns table (id uuid, code text)
language plpgsql security definer set search_path = public as $$
declare r public.ff_players; c text; n text := public._ff_clean_nick(p_nick);
  alphabet text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';  -- no 0/O, 1/I/L
begin
  if auth.uid() is null then raise exception 'Not signed in'; end if;
  if n = '' then n := 'Player'; end if;
  p_fid := left(regexp_replace(coalesce(p_fid,''), '[^A-Za-z0-9]', '', 'g'), 16);
  if p_fid = '' then raise exception 'Missing player id'; end if;
  select * into r from public.ff_players where owner = auth.uid() and fid = p_fid;
  if found then
    update public.ff_players set nick = n, card = public._ff_card(p_card), findable = coalesce(p_findable, true), updated_at = now()
      where ff_players.id = r.id;
    return query select r.id, r.code; return;
  end if;
  if (select count(*) from public.ff_players where owner = auth.uid()) >= 8 then raise exception 'Too many players on this device'; end if;
  loop
    c := '';
    for i in 1..8 loop c := c || substr(alphabet, 1 + (get_byte(uuid_send(gen_random_uuid()), 0) % length(alphabet)), 1); end loop;
    exit when not exists (select 1 from public.ff_players where ff_players.code = c);
  end loop;
  insert into public.ff_players (owner, fid, code, nick, card, findable)
    values (auth.uid(), p_fid, c, n, public._ff_card(p_card), coalesce(p_findable, true)) returning * into r;
  return query select r.id, r.code;
end $$;
