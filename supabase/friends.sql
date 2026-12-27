-- Future Founders: "Find a friend" in the app.
-- Run this AFTER schema.sql, in the Supabase SQL editor. Safe to run again.
--
-- How it works
--   * Each device signs in anonymously (no email, no password) so the database can tell devices apart.
--   * Each player on a device gets a public "friend code" such as K7Q2-M9XD.
--   * A friend types that code to find the player, sees their nickname and Buddy or Bestie, and sends a request.
--   * The request waits until the other player accepts it (with a grown-up's PIN if the family wants that).
--   * Only friends can see each other's scores. There is no name search, no browsing list and no chat.
--
-- Nothing here can be read or changed directly: every table has row level security with no policies,
-- and the app only uses the functions below, which check who is asking.

create extension if not exists pgcrypto;

create table if not exists public.ff_players (
  id         uuid primary key default gen_random_uuid(),
  owner      uuid not null references auth.users(id) on delete cascade,
  fid        text not null,                       -- the player's id in the game (also used by friend links)
  code       text not null unique,                -- public friend code, e.g. K7Q2M9XD (shown as K7Q2-M9XD)
  nick       text not null check (char_length(nick) between 1 and 16),
  card       jsonb not null default '{}'::jsonb,  -- Buddy or Bestie look and scores: {eq, ag, xp, wx, st, sk}
  findable   boolean not null default true,       -- can others find this player by code
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (owner, fid)
);

create table if not exists public.ff_friends (
  from_player uuid not null references public.ff_players(id) on delete cascade,
  to_player   uuid not null references public.ff_players(id) on delete cascade,
  status      text not null default 'pending' check (status in ('pending','accepted')),
  created_at  timestamptz not null default now(),
  primary key (from_player, to_player),
  check (from_player <> to_player)
);
create index if not exists ff_friends_to on public.ff_friends (to_player);

-- Recent look-ups and requests, to stop anyone guessing codes or sending floods of requests
create table if not exists public.ff_activity (
  owner uuid not null references auth.users(id) on delete cascade,
  kind  text not null,
  at    timestamptz not null default now()
);
create index if not exists ff_activity_owner on public.ff_activity (owner, kind, at);

alter table public.ff_players  enable row level security;
alter table public.ff_friends  enable row level security;
alter table public.ff_activity enable row level security;
revoke all on public.ff_players, public.ff_friends, public.ff_activity from anon, authenticated;

-- Anonymous devices are not families: keep them out of the families and entitlements tables
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare pa public.preapproved;
begin
  if coalesce(new.is_anonymous, false) then return new; end if;
  insert into public.families (id, email) values (new.id, lower(new.email)) on conflict (id) do nothing;
  select * into pa from public.preapproved where email = lower(new.email);
  if found then
    insert into public.entitlements (family_id, plan, source, expires_at, note, granted_by)
    values (new.id, 'comp', 'preapproved', public._expiry(pa.days), pa.note, pa.created_by)
    on conflict (family_id) do nothing;
    delete from public.preapproved where email = pa.email;
  else
    insert into public.entitlements (family_id) values (new.id) on conflict (family_id) do nothing;
  end if;
  return new;
end $$;

-- ============ HELPERS ============
create or replace function public._ff_me(p_player uuid) returns public.ff_players
language plpgsql security definer set search_path = public as $$
declare r public.ff_players;
begin
  if auth.uid() is null then raise exception 'Not signed in'; end if;
  select * into r from public.ff_players where id = p_player and owner = auth.uid();
  if not found then raise exception 'Player not found'; end if;
  return r;
end $$;

create or replace function public._ff_limit(p_kind text, p_max int, p_window interval) returns void
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.ff_activity where owner = auth.uid() and kind = p_kind and at > now() - p_window) >= p_max then
    raise exception 'Too many tries. Please wait a while and try again.';
  end if;
  insert into public.ff_activity (owner, kind) values (auth.uid(), p_kind);
  delete from public.ff_activity where at < now() - interval '2 days';
end $$;

create or replace function public._ff_norm(p_code text) returns text
language sql immutable as $$ select upper(regexp_replace(coalesce(p_code,''), '[^A-Za-z0-9]', '', 'g')) $$;

-- Only safe values go into a card
create or replace function public._ff_card(p jsonb) returns jsonb
language sql immutable as $$
  select jsonb_build_object(
    'eq', jsonb_build_object(
      'c', left(regexp_replace(coalesce(p->'eq'->>'c',''), '[^a-z]', '', 'gi'), 12),
      'h', left(regexp_replace(coalesce(p->'eq'->>'h',''), '[^a-z]', '', 'gi'), 12),
      'a', left(regexp_replace(coalesce(p->'eq'->>'a',''), '[^a-z]', '', 'gi'), 12),
      'f', left(regexp_replace(coalesce(p->'eq'->>'f',''), '[^a-z]', '', 'gi'), 12),
      'o', left(regexp_replace(coalesce(p->'eq'->>'o',''), '[^a-z]', '', 'gi'), 12),
      'g', case when p->'eq'->>'g' = 'girl' then 'girl' else 'boy' end),
    'ag', left(regexp_replace(coalesce(p->>'ag',''), '[^a-z]', '', 'gi'), 8),
    'xp', least(greatest(coalesce((p->>'xp')::numeric, 0), 0), 1e7)::int,
    'wx', least(greatest(coalesce((p->>'wx')::numeric, 0), 0), 1e6)::int,
    'st', least(greatest(coalesce((p->>'st')::numeric, 0), 0), 1e5)::int,
    'sk', least(greatest(coalesce((p->>'sk')::numeric, 0), 0), 1e4)::int)
$$;

create or replace function public._ff_clean_nick(p text) returns text
language sql immutable as $$ select left(btrim(regexp_replace(coalesce(p,''), '[<>&"''`\\[:cntrl:]]', '', 'g')), 16) $$;

-- ============ FUNCTIONS THE APP CALLS ============

-- Register (or refresh) a player on this device. Returns the player's id and friend code.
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

-- Look up a friend code: nickname and look only (no scores until you are friends)
create or replace function public.ff_find(p_player uuid, p_code text)
returns table (code text, nick text, eq jsonb, status text)
language plpgsql security definer set search_path = public as $$
declare me public.ff_players := public._ff_me(p_player); t public.ff_players;
begin
  perform public._ff_limit('find', 30, interval '1 hour');
  select * into t from public.ff_players where ff_players.code = public._ff_norm(p_code) and findable;
  if not found then return; end if;
  return query select t.code, t.nick, t.card->'eq',
    case when t.id = me.id then 'self'
         when exists (select 1 from public.ff_friends f where f.status = 'accepted' and ((f.from_player = me.id and f.to_player = t.id) or (f.from_player = t.id and f.to_player = me.id))) then 'friends'
         when exists (select 1 from public.ff_friends f where f.from_player = me.id and f.to_player = t.id) then 'sent'
         when exists (select 1 from public.ff_friends f where f.from_player = t.id and f.to_player = me.id) then 'asked-you'
         else 'none' end;
end $$;

-- Send a friend request. If they already asked you, you become friends straight away.
create or replace function public.ff_request(p_player uuid, p_code text) returns text
language plpgsql security definer set search_path = public as $$
declare me public.ff_players := public._ff_me(p_player); t public.ff_players;
begin
  select * into t from public.ff_players where code = public._ff_norm(p_code) and findable;
  if not found then raise exception 'No player has that code'; end if;
  if t.id = me.id then raise exception 'That is your own code'; end if;
  if exists (select 1 from public.ff_friends f where status = 'accepted' and ((f.from_player = me.id and f.to_player = t.id) or (f.from_player = t.id and f.to_player = me.id))) then return 'friends'; end if;
  if exists (select 1 from public.ff_friends f where f.from_player = t.id and f.to_player = me.id) then
    update public.ff_friends set status = 'accepted' where from_player = t.id and to_player = me.id;
    return 'friends';
  end if;
  if exists (select 1 from public.ff_friends f where f.from_player = me.id and f.to_player = t.id) then return 'sent'; end if;
  perform public._ff_limit('request', 20, interval '1 day');
  insert into public.ff_friends (from_player, to_player) values (me.id, t.id);
  return 'sent';
end $$;

-- Accept or decline a request someone sent you
create or replace function public.ff_respond(p_player uuid, p_code text, p_accept boolean) returns void
language plpgsql security definer set search_path = public as $$
declare me public.ff_players := public._ff_me(p_player); t public.ff_players;
begin
  select * into t from public.ff_players where code = public._ff_norm(p_code);
  if not found then return; end if;
  if p_accept then
    update public.ff_friends set status = 'accepted' where from_player = t.id and to_player = me.id and status = 'pending';
  else
    delete from public.ff_friends where from_player = t.id and to_player = me.id and status = 'pending';
  end if;
end $$;

-- Remove a friend, cancel a request you sent, or decline one sent to you
create or replace function public.ff_remove(p_player uuid, p_fid text) returns void
language plpgsql security definer set search_path = public as $$
declare me public.ff_players := public._ff_me(p_player);
begin
  delete from public.ff_friends f using public.ff_players t
   where t.fid = p_fid and ((f.from_player = me.id and f.to_player = t.id) or (f.from_player = t.id and f.to_player = me.id));
end $$;

-- Everything the Friends tab needs: friends with scores, requests for you, requests you sent
create or replace function public.ff_list(p_player uuid)
returns table (kind text, fid text, code text, nick text, card jsonb, at timestamptz)
language plpgsql security definer set search_path = public as $$
declare me public.ff_players := public._ff_me(p_player);
begin
  return query
    select 'friend', t.fid, t.code, t.nick, t.card, t.updated_at
      from public.ff_friends f join public.ff_players t on t.id = case when f.from_player = me.id then f.to_player else f.from_player end
     where f.status = 'accepted' and (f.from_player = me.id or f.to_player = me.id)
    union all
    select 'incoming', t.fid, t.code, t.nick, jsonb_build_object('eq', t.card->'eq'), f.created_at
      from public.ff_friends f join public.ff_players t on t.id = f.from_player
     where f.status = 'pending' and f.to_player = me.id
    union all
    select 'outgoing', t.fid, t.code, t.nick, jsonb_build_object('eq', t.card->'eq'), f.created_at
      from public.ff_friends f join public.ff_players t on t.id = f.to_player
     where f.status = 'pending' and f.from_player = me.id;
end $$;

-- Remove a player from Find a friend (and all their friendships)
create or replace function public.ff_unregister(p_player uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform public._ff_me(p_player);
  delete from public.ff_players where id = p_player;
end $$;

revoke all on function public._ff_me(uuid), public._ff_limit(text,int,interval) from public, anon, authenticated;
grant execute on function public.ff_register(text,text,jsonb,boolean), public.ff_find(uuid,text), public.ff_request(uuid,text),
  public.ff_respond(uuid,text,boolean), public.ff_remove(uuid,text), public.ff_list(uuid), public.ff_unregister(uuid) to authenticated;
