-- Future Founders: find a friend by their grown-up's family email.
-- Run after schema.sql, friends.sql and duels.sql. Safe to run more than once.
-- A player becomes findable by email only after a grown-up signs in to the
-- Family account on that phone. Only nickname and character are shown, and
-- the friend still has to tap Accept.

alter table public.ff_players add column if not exists family uuid references public.families(id) on delete set null;
create index if not exists ff_players_family on public.ff_players (family);

-- Called with the parent's family sign-in, on the phone that holds the player
create or replace function public.ff_link_family(p_player uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or not exists (select 1 from public.families where id = auth.uid()) then
    raise exception 'Sign in to the Family account first';
  end if;
  update public.ff_players set family = auth.uid() where id = p_player;
end $$;

-- Players in the family that uses this email (exact match only)
create or replace function public.ff_find_email(p_player uuid, p_email text)
returns table (code text, nick text, eq jsonb, status text)
language plpgsql security definer set search_path = public as $$
declare me public.ff_players := public._ff_me(p_player); fam uuid;
begin
  perform public._ff_limit('email', 15, interval '1 day');
  select f.id into fam from public.families f where f.email = lower(trim(coalesce(p_email, ''))) limit 1;
  if fam is null then return; end if;
  return query
    select t.code, t.nick, t.card->'eq',
      case when t.id = me.id then 'self'
           when exists (select 1 from public.ff_friends f where f.status = 'accepted' and ((f.from_player = me.id and f.to_player = t.id) or (f.from_player = t.id and f.to_player = me.id))) then 'friends'
           when exists (select 1 from public.ff_friends f where f.from_player = me.id and f.to_player = t.id) then 'sent'
           when exists (select 1 from public.ff_friends f where f.from_player = t.id and f.to_player = me.id) then 'asked-you'
           else 'none' end
    from public.ff_players t
    where t.family = fam and t.findable
    order by t.nick
    limit 8;
end $$;

grant execute on function public.ff_link_family(uuid), public.ff_find_email(uuid, text) to authenticated;

-- A grown-up turned email search off: stop this player being found by email
create or replace function public.ff_unlink_family(p_player uuid) returns void
language plpgsql security definer set search_path = public as $$
declare me public.ff_players := public._ff_me(p_player);
begin
  update public.ff_players set family = null where id = me.id;
end $$;
grant execute on function public.ff_unlink_family(uuid) to authenticated;
