-- Future Founders: accounts, access and admin
-- Run this once in your Supabase project (SQL editor > New query > paste > Run).
-- Safe by default: players can only read their own family's data; every admin
-- action goes through a function that first checks the caller is in public.admins.

-- ============ TABLES ============

-- One row per parent account (a "family"). Children never have their own login.
create table if not exists public.families (
  id              uuid primary key references auth.users(id) on delete cascade,
  email           text not null,
  created_at      timestamptz not null default now(),
  last_seen       timestamptz not null default now(),
  players         jsonb not null default '[]'::jsonb,  -- [{name, age}] for the admin list
  save            jsonb,                                -- the whole game save, for cloud sync
  save_updated_at timestamptz
);

-- What each family can play. 'free' = free plan. 'comp' = free access you gave them.
-- 'paid' = a paying subscriber (set later by the App Store / Play Store / Stripe hook).
create table if not exists public.entitlements (
  family_id  uuid primary key references public.families(id) on delete cascade,
  plan       text not null default 'free' check (plan in ('free','trial','paid','comp')),
  source     text not null default 'signup' check (source in ('signup','admin','code','preapproved','app_store','play_store','stripe')),
  expires_at timestamptz,          -- null = no end date
  note       text,
  granted_by text,
  updated_at timestamptz not null default now()
);

create table if not exists public.admins (
  user_id  uuid primary key references auth.users(id) on delete cascade,
  added_at timestamptz not null default now()
);

-- Free access promised to an email before that person has signed up.
create table if not exists public.preapproved (
  email      text primary key,
  days       int check (days is null or days > 0),   -- null = forever
  note       text,
  created_at timestamptz not null default now(),
  created_by text
);

create table if not exists public.gift_codes (
  code        text primary key check (code ~ '^[A-Z0-9-]{4,32}$'),
  days        int check (days is null or days > 0),  -- null = forever
  max_uses    int not null default 1 check (max_uses > 0),
  uses        int not null default 0,
  active      boolean not null default true,
  valid_until timestamptz,                             -- last day the code can be redeemed
  note        text,
  created_at  timestamptz not null default now(),
  created_by  text
);

create table if not exists public.code_redemptions (
  code        text not null references public.gift_codes(code) on delete cascade,
  family_id   uuid not null references public.families(id) on delete cascade,
  redeemed_at timestamptz not null default now(),
  primary key (code, family_id)
);

create table if not exists public.admin_log (
  id          bigserial primary key,
  at          timestamptz not null default now(),
  admin_email text,
  action      text not null,
  target      text,
  detail      jsonb
);

-- ============ ROW LEVEL SECURITY ============

alter table public.families         enable row level security;
alter table public.entitlements     enable row level security;
alter table public.admins           enable row level security;
alter table public.preapproved      enable row level security;
alter table public.gift_codes       enable row level security;
alter table public.code_redemptions enable row level security;
alter table public.admin_log        enable row level security;

drop policy if exists "own family read"   on public.families;
drop policy if exists "own family update" on public.families;
drop policy if exists "own access read"   on public.entitlements;
create policy "own family read"   on public.families     for select to authenticated using (id = auth.uid());
create policy "own family update" on public.families     for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy "own access read"   on public.entitlements for select to authenticated using (family_id = auth.uid());
-- No policies on admins, preapproved, gift_codes, code_redemptions, admin_log: nobody can
-- touch them directly. Admin tools use the functions below.

-- Families may only change their save, player list and last-seen time (not their email).
revoke all on public.families from anon, authenticated;
grant select on public.families to authenticated;
grant update (save, save_updated_at, players, last_seen) on public.families to authenticated;
revoke all on public.entitlements from anon, authenticated;
grant select on public.entitlements to authenticated;
revoke all on public.admins, public.preapproved, public.gift_codes, public.code_redemptions, public.admin_log from anon, authenticated;

-- ============ HELPERS ============

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid())
$$;

create or replace function public._require_admin() returns text
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Not allowed' using errcode = '42501'; end if;
  return (select email from auth.users where id = auth.uid());
end $$;

create or replace function public._expiry(p_days int) returns timestamptz
language sql immutable as $$ select case when p_days is null then null else now() + make_interval(days => p_days) end $$;

-- New sign-up: create the family, give the free plan, apply any pre-approval.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare pa public.preapproved;
begin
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

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============ FAMILY FUNCTIONS ============

create or replace function public.redeem_code(p_code text) returns public.entitlements
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); c public.gift_codes; e public.entitlements; base timestamptz;
begin
  if uid is null then raise exception 'Please sign in first'; end if;
  select * into c from public.gift_codes where code = upper(trim(p_code)) for update;
  if not found or not c.active then raise exception 'That code does not work'; end if;
  if c.valid_until is not null and c.valid_until < now() then raise exception 'That code has expired'; end if;
  if c.uses >= c.max_uses then raise exception 'That code has already been used'; end if;
  if exists (select 1 from public.code_redemptions where code = c.code and family_id = uid) then
    raise exception 'You have already used this code';
  end if;
  select * into e from public.entitlements where family_id = uid for update;
  if e.plan = 'paid' and (e.expires_at is null or e.expires_at > now()) then
    raise exception 'You already have full access';
  end if;
  if e.plan in ('comp','trial') and e.expires_at is null then
    raise exception 'You already have full access';
  end if;
  -- Add the code's days on top of any free time still left.
  base := case when e.plan in ('comp','trial') and e.expires_at > now() then e.expires_at else now() end;
  update public.entitlements set
    plan = 'comp', source = 'code',
    expires_at = case when c.days is null then null else base + make_interval(days => c.days) end,
    note = 'Code ' || c.code, granted_by = c.created_by, updated_at = now()
  where family_id = uid returning * into e;
  update public.gift_codes set uses = uses + 1 where code = c.code;
  insert into public.code_redemptions (code, family_id) values (c.code, uid);
  return e;
end $$;

-- Apple and Google require in-app account deletion.
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'Please sign in first'; end if;
  delete from auth.users where id = auth.uid();
end $$;

-- ============ ADMIN FUNCTIONS ============

create or replace function public.admin_stats() returns json
language plpgsql stable security definer set search_path = public as $$
begin
  perform public._require_admin();
  return json_build_object(
    'families',  (select count(*) from public.families),
    'with_access', (select count(*) from public.entitlements where plan <> 'free' and (expires_at is null or expires_at > now())),
    'paid',      (select count(*) from public.entitlements where plan = 'paid' and (expires_at is null or expires_at > now())),
    'free_given',(select count(*) from public.entitlements where plan = 'comp' and (expires_at is null or expires_at > now())),
    'active_7d', (select count(*) from public.families where last_seen > now() - interval '7 days'),
    'new_7d',    (select count(*) from public.families where created_at > now() - interval '7 days'),
    'players',   (select coalesce(sum(jsonb_array_length(players)),0) from public.families),
    'codes_active', (select count(*) from public.gift_codes where active and uses < max_uses and (valid_until is null or valid_until > now())),
    'preapproved', (select count(*) from public.preapproved)
  );
end $$;

create or replace function public.admin_families(p_search text default '', p_limit int default 200)
returns table (id uuid, email text, created_at timestamptz, last_seen timestamptz, players jsonb,
               plan text, source text, expires_at timestamptz, note text, has_access boolean)
language plpgsql stable security definer set search_path = public as $$
begin
  perform public._require_admin();
  return query
    select f.id, f.email, f.created_at, f.last_seen, f.players, e.plan, e.source, e.expires_at, e.note,
           (e.plan <> 'free' and (e.expires_at is null or e.expires_at > now()))
    from public.families f join public.entitlements e on e.family_id = f.id
    where coalesce(p_search,'') = '' or f.email ilike '%' || p_search || '%'
       or f.players::text ilike '%' || p_search || '%'
    order by f.last_seen desc
    limit least(greatest(p_limit,1),1000);
end $$;

create or replace function public.admin_grant(p_family uuid, p_days int, p_note text default null)
returns public.entitlements
language plpgsql security definer set search_path = public as $$
declare me text := public._require_admin(); e public.entitlements;
begin
  update public.entitlements set plan = 'comp', source = 'admin', expires_at = public._expiry(p_days),
    note = p_note, granted_by = me, updated_at = now()
  where family_id = p_family returning * into e;
  if not found then raise exception 'No such family'; end if;
  insert into public.admin_log (admin_email, action, target, detail)
  values (me, 'grant', (select email from public.families where id = p_family), json_build_object('days', p_days, 'note', p_note));
  return e;
end $$;

-- Give free access by email. If they haven't signed up yet, it waits for them.
create or replace function public.admin_grant_email(p_email text, p_days int, p_note text default null)
returns text
language plpgsql security definer set search_path = public as $$
declare me text := public._require_admin(); fid uuid; em text := lower(trim(p_email));
begin
  if em !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'That does not look like an email address'; end if;
  select id into fid from public.families where email = em;
  if fid is not null then
    perform public.admin_grant(fid, p_days, p_note);
    return 'granted';
  end if;
  insert into public.preapproved (email, days, note, created_by) values (em, p_days, p_note, me)
  on conflict (email) do update set days = excluded.days, note = excluded.note, created_by = excluded.created_by, created_at = now();
  insert into public.admin_log (admin_email, action, target, detail) values (me, 'preapprove', em, json_build_object('days', p_days, 'note', p_note));
  return 'preapproved';
end $$;

create or replace function public.admin_revoke(p_family uuid) returns public.entitlements
language plpgsql security definer set search_path = public as $$
declare me text := public._require_admin(); e public.entitlements;
begin
  update public.entitlements set plan = 'free', source = 'admin', expires_at = null, note = 'Access removed', granted_by = me, updated_at = now()
  where family_id = p_family and plan <> 'paid' returning * into e;
  if not found then raise exception 'Not changed: no such family, or they are a paying subscriber (cancel in the store instead)'; end if;
  insert into public.admin_log (admin_email, action, target) values (me, 'revoke', (select email from public.families where id = p_family));
  return e;
end $$;

create or replace function public.admin_preapproved() returns setof public.preapproved
language plpgsql stable security definer set search_path = public as $$
begin perform public._require_admin(); return query select * from public.preapproved order by created_at desc; end $$;

create or replace function public.admin_remove_preapproved(p_email text) returns void
language plpgsql security definer set search_path = public as $$
declare me text := public._require_admin();
begin
  delete from public.preapproved where email = lower(trim(p_email));
  insert into public.admin_log (admin_email, action, target) values (me, 'unpreapprove', lower(trim(p_email)));
end $$;

create or replace function public.admin_create_code(p_code text, p_days int, p_max_uses int default 1,
  p_valid_until timestamptz default null, p_note text default null) returns public.gift_codes
language plpgsql security definer set search_path = public as $$
declare me text := public._require_admin(); c public.gift_codes; k text := upper(trim(coalesce(p_code,'')));
  abc text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
begin
  if k = '' then
    k := 'FF-';
    for i in 1..8 loop
      k := k || substr(abc, 1 + floor(random() * length(abc))::int, 1);
      if i = 4 then k := k || '-'; end if;
    end loop;
  end if;
  insert into public.gift_codes (code, days, max_uses, valid_until, note, created_by)
  values (k, p_days, greatest(coalesce(p_max_uses,1),1), p_valid_until, p_note, me) returning * into c;
  insert into public.admin_log (admin_email, action, target, detail) values (me, 'create_code', k, json_build_object('days', p_days, 'max_uses', p_max_uses));
  return c;
end $$;

create or replace function public.admin_codes() returns setof public.gift_codes
language plpgsql stable security definer set search_path = public as $$
begin perform public._require_admin(); return query select * from public.gift_codes order by created_at desc; end $$;

create or replace function public.admin_set_code_active(p_code text, p_active boolean) returns void
language plpgsql security definer set search_path = public as $$
declare me text := public._require_admin();
begin
  update public.gift_codes set active = p_active where code = p_code;
  insert into public.admin_log (admin_email, action, target, detail) values (me, case when p_active then 'enable_code' else 'disable_code' end, p_code, null);
end $$;

create or replace function public.admin_log_list(p_limit int default 100) returns setof public.admin_log
language plpgsql stable security definer set search_path = public as $$
begin perform public._require_admin(); return query select * from public.admin_log order by at desc limit least(greatest(p_limit,1),500); end $$;

-- Only signed-in users may call functions; admin ones also check public.admins.
revoke execute on all functions in schema public from public, anon;
grant execute on function public.is_admin(), public.redeem_code(text), public.delete_my_account(),
  public.admin_stats(), public.admin_families(text,int), public.admin_grant(uuid,int,text),
  public.admin_grant_email(text,int,text), public.admin_revoke(uuid), public.admin_preapproved(),
  public.admin_remove_preapproved(text), public.admin_create_code(text,int,int,timestamptz,text),
  public.admin_codes(), public.admin_set_code_active(text,boolean), public.admin_log_list(int)
  to authenticated;

-- ============ MAKE YOURSELF AN ADMIN ============
-- After you have signed in to the app once with your email, run (with your email):
--   insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';
