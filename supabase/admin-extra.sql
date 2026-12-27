-- Future Founders: admin extras. Run after the other parts. Safe to run more than once.

-- Delete a family account completely (email, saved progress, access).
-- Not allowed for admins or paying subscribers.
create or replace function public.admin_delete_family(p_family uuid) returns void
language plpgsql security definer set search_path = public as $$
declare me text := public._require_admin(); em text;
begin
  select email into em from public.families where id = p_family;
  if em is null then raise exception 'No such account'; end if;
  if exists (select 1 from public.admins where user_id = p_family) then raise exception 'That is an admin account. Remove it from admins first.'; end if;
  if exists (select 1 from public.entitlements where family_id = p_family and plan = 'paid' and (expires_at is null or expires_at > now())) then
    raise exception 'They are a paying subscriber. Cancel in the store first.';
  end if;
  delete from auth.users where id = p_family;
  insert into public.admin_log (admin_email, action, target) values (me, 'delete_account', em);
end $$;
grant execute on function public.admin_delete_family(uuid) to authenticated;

-- ============ GUEST LOG ============
-- Anonymous: a random device id and how far they got. No names, emails or nicknames.
create table if not exists public.ff_guests (
  gid text primary key check (gid ~ '^g_[a-z0-9]{8,32}$'),
  first_seen timestamptz not null default now(),
  last_seen timestamptz not null default now(),
  visits int not null default 1,
  app_v text, age_group text, platform text,
  installed boolean default false,
  players int default 1, stage int default 1, lessons int default 0, xp int default 0,
  ev jsonb not null default '{}'::jsonb,
  reason text,
  signed_up boolean not null default false,
  signed_up_at timestamptz
);
alter table public.ff_guests enable row level security;  -- no direct access; only the functions below

create or replace function public.ff_guest_ping(p jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare g text := lower(coalesce(p->>'gid','')); e jsonb := '{}'::jsonb; k text;
  n int := least(greatest(coalesce((p->>'lessons')::int,0),0),1000);
begin
  if g !~ '^g_[a-z0-9]{8,32}$' then return; end if;
  foreach k in array array['nudge_shown','nudge_yes','nudge_no','family_open','signin_start','code_sent','friends_open','lesson_quit'] loop
    if p->'ev' ? k then e := e || jsonb_build_object(k, least(greatest(coalesce((p->'ev'->>k)::int,0),0),999)); end if;
  end loop;
  insert into public.ff_guests as t (gid, app_v, age_group, platform, installed, players, stage, lessons, xp, ev, reason, signed_up, signed_up_at)
  values (g, left(p->>'v',8), left(p->>'age',6), left(p->>'plat',10), coalesce((p->>'inst')::boolean,false),
    least(coalesce((p->>'players')::int,1),20), least(coalesce((p->>'stage')::int,1),9), n, least(coalesce((p->>'xp')::int,0),10000000),
    e, case when p->>'reason' in ('trying','no_email','hassle','unsure','other') then p->>'reason' end,
    coalesce((p->>'signed')::boolean,false), case when (p->>'signed')::boolean then now() end)
  on conflict (gid) do update set
    visits = t.visits + case when t.last_seen < now() - interval '30 minutes' then 1 else 0 end,
    last_seen = now(), app_v = excluded.app_v, age_group = excluded.age_group, platform = excluded.platform,
    installed = t.installed or excluded.installed, players = excluded.players,
    stage = greatest(t.stage, excluded.stage), lessons = greatest(t.lessons, excluded.lessons), xp = greatest(t.xp, excluded.xp),
    ev = t.ev || excluded.ev, reason = coalesce(excluded.reason, t.reason),
    signed_up = t.signed_up or excluded.signed_up,
    signed_up_at = coalesce(t.signed_up_at, excluded.signed_up_at);
  if random() < 0.01 then delete from public.ff_guests where last_seen < now() - interval '180 days'; end if;
end $$;
grant execute on function public.ff_guest_ping(jsonb) to anon, authenticated;

create or replace function public.admin_guests(p_days int default 90) returns setof public.ff_guests
language plpgsql security definer set search_path = public as $$
begin
  perform public._require_admin();
  return query select * from public.ff_guests where last_seen > now() - make_interval(days => p_days) order by last_seen desc limit 2000;
end $$;
grant execute on function public.admin_guests(int) to authenticated;
