-- Future Founders: duels and gifts between friends, delivered inside the app (no links).
-- Run AFTER friends.sql, in the Supabase SQL editor. Safe to run again.
-- Only accepted friends can challenge each other. Rows hold the duel's question set (stage + seed) and the two scores.

create table if not exists public.ff_duels (
  id          uuid primary key default gen_random_uuid(),
  did         text not null,                         -- the duel's id in the game
  from_player uuid not null references public.ff_players(id) on delete cascade,
  to_player   uuid not null references public.ff_players(id) on delete cascade,
  stg         text not null check (stg in ('jr','1','2','3','4')),
  seed        bigint not null,
  from_s      int not null check (from_s between 0 and 5),
  from_t      int not null check (from_t between 0 and 3600000),
  to_s        int check (to_s between 0 and 5),
  to_t        int check (to_t between 0 and 3600000),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  unique (from_player, to_player, did),
  check (from_player <> to_player)
);
create index if not exists ff_duels_to on public.ff_duels (to_player, updated_at);
create index if not exists ff_duels_from on public.ff_duels (from_player, updated_at);
alter table public.ff_duels add column if not exists declined boolean not null default false;
alter table public.ff_duels enable row level security;
revoke all on public.ff_duels from anon, authenticated;

-- Send a challenge to a friend (you have already played it)
create or replace function public.ff_duel_send(p_player uuid, p_fid text, p_did text, p_stg text, p_seed bigint, p_s int, p_t int) returns void
language plpgsql security definer set search_path = public as $$
declare me public.ff_players := public._ff_me(p_player); t public.ff_players;
begin
  select * into t from public.ff_players x where x.fid = left(regexp_replace(coalesce(p_fid,''), '[^A-Za-z0-9]', '', 'g'), 16)
    and exists (select 1 from public.ff_friends f where f.status = 'accepted'
                and ((f.from_player = me.id and f.to_player = x.id) or (f.from_player = x.id and f.to_player = me.id)))
    limit 1;
  if not found then raise exception 'You can only challenge friends'; end if;
  perform public._ff_limit('duel', 40, interval '1 day');
  delete from public.ff_duels where updated_at < now() - interval '60 days' and (from_player = me.id or to_player = me.id);
  insert into public.ff_duels (did, from_player, to_player, stg, seed, from_s, from_t)
    values (left(regexp_replace(coalesce(p_did,''), '[^A-Za-z0-9]', '', 'g'), 16), me.id, t.id, p_stg, p_seed,
            greatest(0, least(5, p_s)), greatest(0, least(3600000, p_t)))
    on conflict (from_player, to_player, did) do nothing;
end $$;

-- Answer a challenge you received
create or replace function public.ff_duel_reply(p_player uuid, p_fid text, p_did text, p_s int, p_t int) returns void
language plpgsql security definer set search_path = public as $$
declare me public.ff_players := public._ff_me(p_player);
begin
  update public.ff_duels d set to_s = greatest(0, least(5, p_s)), to_t = greatest(0, least(3600000, p_t)), updated_at = now()
    from public.ff_players f
   where d.to_player = me.id and d.did = p_did and d.from_player = f.id and f.fid = p_fid and d.to_s is null;
end $$;

-- Say "not now" to a challenge
create or replace function public.ff_duel_decline(p_player uuid, p_fid text, p_did text) returns void
language plpgsql security definer set search_path = public as $$
declare me public.ff_players := public._ff_me(p_player);
begin
  update public.ff_duels d set declined = true, updated_at = now()
    from public.ff_players f
   where d.to_player = me.id and d.did = p_did and d.from_player = f.id and f.fid = p_fid and d.to_s is null;
end $$;

drop function if exists public.ff_duel_list(uuid);
-- Recent duels for the Friends tab: challenges you sent and received, with both scores
create or replace function public.ff_duel_list(p_player uuid)
returns table (dir text, did text, fid text, stg text, seed bigint, from_s int, from_t int, to_s int, to_t int, declined boolean, at timestamptz)
language plpgsql security definer set search_path = public as $$
declare me public.ff_players := public._ff_me(p_player);
begin
  return query
    select case when d.from_player = me.id then 'out' else 'in' end, d.did, o.fid, d.stg, d.seed, d.from_s, d.from_t, d.to_s, d.to_t, d.declined, d.updated_at
      from public.ff_duels d join public.ff_players o on o.id = case when d.from_player = me.id then d.to_player else d.from_player end
     where (d.from_player = me.id or d.to_player = me.id) and d.updated_at > now() - interval '60 days'
     order by d.updated_at desc limit 60;
end $$;

-- Gifts between friends: coins or a Shop item, picked up inside the app
create table if not exists public.ff_gifts (
  id          uuid primary key default gen_random_uuid(),
  gid         text not null,
  from_player uuid not null references public.ff_players(id) on delete cascade,
  to_player   uuid not null references public.ff_players(id) on delete cascade,
  ty          text not null check (ty in ('coins','c','h','a','f','o','s')),
  k           text not null default '' check (char_length(k) <= 16),
  n           int not null default 0 check (n between 0 and 500),
  created_at  timestamptz not null default now(),
  claimed_at  timestamptz,
  unique (from_player, gid),
  check (from_player <> to_player)
);
create index if not exists ff_gifts_to on public.ff_gifts (to_player, claimed_at);
alter table public.ff_gifts enable row level security;
revoke all on public.ff_gifts from anon, authenticated;

create or replace function public.ff_gift_send(p_player uuid, p_fid text, p_gid text, p_ty text, p_k text, p_n int) returns void
language plpgsql security definer set search_path = public as $$
declare me public.ff_players := public._ff_me(p_player); t public.ff_players;
begin
  select * into t from public.ff_players x where x.fid = left(regexp_replace(coalesce(p_fid,''), '[^A-Za-z0-9]', '', 'g'), 16)
    and exists (select 1 from public.ff_friends f where f.status = 'accepted'
                and ((f.from_player = me.id and f.to_player = x.id) or (f.from_player = x.id and f.to_player = me.id)))
    limit 1;
  if not found then raise exception 'You can only send gifts to friends'; end if;
  perform public._ff_limit('gift', 30, interval '1 day');
  delete from public.ff_gifts where created_at < now() - interval '60 days' and (from_player = me.id or to_player = me.id);
  insert into public.ff_gifts (gid, from_player, to_player, ty, k, n)
    values (left(regexp_replace(coalesce(p_gid,''), '[^A-Za-z0-9]', '', 'g'), 16), me.id, t.id, p_ty,
            left(regexp_replace(coalesce(p_k,''), '[^A-Za-z0-9]', '', 'g'), 16), greatest(0, least(500, coalesce(p_n,0))))
    on conflict (from_player, gid) do nothing;
end $$;

-- Gifts waiting for you (each is handed over once)
create or replace function public.ff_gift_inbox(p_player uuid)
returns table (gid text, fid text, ty text, k text, n int)
language plpgsql security definer set search_path = public as $$
declare me public.ff_players := public._ff_me(p_player);
begin
  return query
    update public.ff_gifts g set claimed_at = now()
      from public.ff_players o
     where g.to_player = me.id and g.claimed_at is null and o.id = g.from_player
    returning g.gid, o.fid, g.ty, g.k, g.n;
end $$;

grant execute on function public.ff_duel_decline(uuid,text,text), public.ff_gift_send(uuid,text,text,text,text,int), public.ff_gift_inbox(uuid) to authenticated;
grant execute on function public.ff_duel_send(uuid,text,text,text,bigint,int,int), public.ff_duel_reply(uuid,text,text,int,int),
  public.ff_duel_list(uuid) to authenticated;
