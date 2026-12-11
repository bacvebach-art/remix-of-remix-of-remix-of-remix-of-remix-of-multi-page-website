create type public.app_role as enum ('admin', 'user');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  character_name text not null default '',
  created_at timestamptz not null default now()
);

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  unique (user_id, role)
);

create table public.qtv_emails (
  email text primary key
);

create table public.temple_accounts (
  user_id uuid primary key,
  spins integer not null default 0,
  silver integer not null default 0,
  gold integer not null default 0,
  merit integer not null default 0,
  unlocked boolean not null default false,
  updated_at timestamptz not null default now()
);

create table public.temple_spins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  prize text not null,
  detail text not null default '',
  silver integer not null default 0,
  gold integer not null default 0,
  created_at timestamptz not null default now()
);
create index temple_spins_user_idx on public.temple_spins (user_id, created_at desc);
create index temple_spins_created_idx on public.temple_spins (created_at desc);

create table public.temple_offerings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  items jsonb not null,
  silver integer not null,
  merit integer not null,
  beneficiary text not null default '',
  to_self boolean not null default true,
  created_at timestamptz not null default now()
);
create index temple_offerings_user_idx on public.temple_offerings (user_id, created_at desc);
create index temple_offerings_created_idx on public.temple_offerings (created_at desc);

create table public.temple_fortunes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  fortune_no integer not null,
  aspect text not null,
  created_at timestamptz not null default now()
);
create index temple_fortunes_user_idx on public.temple_fortunes (user_id, created_at desc);
create index temple_fortunes_created_idx on public.temple_fortunes (created_at desc);

create table public.temple_grants (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  admin_id uuid not null,
  spins integer not null default 0,
  silver integer not null default 0,
  gold integer not null default 0,
  merit integer not null default 0,
  unlocked boolean,
  note text not null default '',
  created_at timestamptz not null default now()
);
create index temple_grants_user_idx on public.temple_grants (user_id, created_at desc);
create index temple_grants_created_idx on public.temple_grants (created_at desc);

grant select on public.profiles to authenticated;
grant update (character_name) on public.profiles to authenticated;
grant all on public.profiles to service_role;
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
grant all on public.qtv_emails to service_role;
grant select on public.temple_accounts, public.temple_spins, public.temple_offerings, public.temple_fortunes, public.temple_grants to authenticated;
grant all on public.temple_accounts, public.temple_spins, public.temple_offerings, public.temple_fortunes, public.temple_grants to service_role;

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.qtv_emails enable row level security;
alter table public.temple_accounts enable row level security;
alter table public.temple_spins enable row level security;
alter table public.temple_offerings enable row level security;
alter table public.temple_fortunes enable row level security;
alter table public.temple_grants enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create policy "Own profile or QTV can read" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));
create policy "Own profile can be edited" on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "Own roles or QTV can read" on public.user_roles for select to authenticated
  using (user_id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));
create policy "Own account or QTV can read" on public.temple_accounts for select to authenticated
  using (user_id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));
create policy "Own spins or QTV can read" on public.temple_spins for select to authenticated
  using (user_id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));
create policy "Own offerings or QTV can read" on public.temple_offerings for select to authenticated
  using (user_id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));
create policy "Own fortunes or QTV can read" on public.temple_fortunes for select to authenticated
  using (user_id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));
create policy "Own grants or QTV can read" on public.temple_grants for select to authenticated
  using (user_id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));

-- New sign-ups get a profile and an empty ledger; listed QTV emails become QTV.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email) on conflict (id) do nothing;
  insert into public.temple_accounts (user_id) values (new.id) on conflict (user_id) do nothing;
  if new.email is not null and exists (select 1 from public.qtv_emails where lower(email) = lower(new.email)) then
    insert into public.user_roles (user_id, role) values (new.id, 'admin') on conflict do nothing;
  end if;
  return new;
end;
$$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Weeks start on Monday, Vietnam time.
create or replace function public.temple_week_start()
returns timestamptz
language sql
stable
set search_path = public
as $$
  select date_trunc('week', now() at time zone 'Asia/Ho_Chi_Minh') at time zone 'Asia/Ho_Chi_Minh'
$$;

create or replace function public.temple_apply_spin(_user uuid, _prize text, _detail text, _silver integer, _gold integer)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare v integer;
begin
  update public.temple_accounts
    set spins = spins - 1, silver = silver + _silver, gold = gold + _gold, updated_at = now()
    where user_id = _user and spins > 0
    returning spins into v;
  if not found then raise exception 'NO_SPINS'; end if;
  insert into public.temple_spins (user_id, prize, detail, silver, gold) values (_user, _prize, _detail, _silver, _gold);
  return v;
end;
$$;

create or replace function public.temple_apply_offering(_user uuid, _items jsonb, _silver integer, _merit integer, _beneficiary text, _to_self boolean)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare acc public.temple_accounts; n integer;
begin
  select * into acc from public.temple_accounts where user_id = _user for update;
  if not found or not acc.unlocked then raise exception 'LOCKED'; end if;
  if _merit < 1 or _merit > 100 then raise exception 'MERIT_CAP'; end if;
  select count(*) into n from public.temple_offerings where user_id = _user and created_at >= public.temple_week_start();
  if n >= 2 then raise exception 'WEEK_LIMIT'; end if;
  if acc.silver < _silver then raise exception 'NO_SILVER'; end if;
  update public.temple_accounts
    set silver = silver - _silver, merit = merit + (case when _to_self then _merit else 0 end), updated_at = now()
    where user_id = _user;
  insert into public.temple_offerings (user_id, items, silver, merit, beneficiary, to_self)
    values (_user, _items, _silver, _merit, _beneficiary, _to_self);
  return n + 1;
end;
$$;

create or replace function public.temple_apply_fortune(_user uuid, _no integer, _aspect text)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare n integer;
begin
  perform 1 from public.temple_accounts where user_id = _user for update;
  if not found then raise exception 'LOCKED'; end if;
  select count(*) into n from public.temple_fortunes where user_id = _user and created_at >= public.temple_week_start();
  if n >= 2 then raise exception 'WEEK_LIMIT'; end if;
  insert into public.temple_fortunes (user_id, fortune_no, aspect) values (_user, _no, _aspect);
  return n + 1;
end;
$$;

create or replace function public.temple_admin_grant(_admin uuid, _user uuid, _spins integer, _silver integer, _gold integer, _merit integer, _unlocked boolean, _note text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.has_role(_admin, 'admin') then raise exception 'FORBIDDEN'; end if;
  update public.temple_accounts
    set spins = greatest(0, spins + _spins), silver = greatest(0, silver + _silver),
        gold = greatest(0, gold + _gold), merit = greatest(0, merit + _merit),
        unlocked = coalesce(_unlocked, unlocked), updated_at = now()
    where user_id = _user;
  if not found then raise exception 'NO_ACCOUNT'; end if;
  insert into public.temple_grants (user_id, admin_id, spins, silver, gold, merit, unlocked, note)
    values (_user, _admin, _spins, _silver, _gold, _merit, _unlocked, coalesce(_note, ''));
end;
$$;

revoke execute on function public.temple_week_start() from public, anon, authenticated;
revoke execute on function public.temple_apply_spin(uuid, text, text, integer, integer) from public, anon, authenticated;
revoke execute on function public.temple_apply_offering(uuid, jsonb, integer, integer, text, boolean) from public, anon, authenticated;
revoke execute on function public.temple_apply_fortune(uuid, integer, text) from public, anon, authenticated;
revoke execute on function public.temple_admin_grant(uuid, uuid, integer, integer, integer, integer, boolean, text) from public, anon, authenticated;
grant execute on function public.temple_week_start() to service_role;
grant execute on function public.temple_apply_spin(uuid, text, text, integer, integer) to service_role;
grant execute on function public.temple_apply_offering(uuid, jsonb, integer, integer, text, boolean) to service_role;
grant execute on function public.temple_apply_fortune(uuid, integer, text) to service_role;
grant execute on function public.temple_admin_grant(uuid, uuid, integer, integer, integer, integer, boolean, text) to service_role;