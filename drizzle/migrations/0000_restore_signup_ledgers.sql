create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_email text := coalesce(new.email, '');
begin
  insert into public.profiles (id, email, character_name)
  values (new.id, v_email, '')
  on conflict (id) do nothing;

  insert into public.temple_accounts (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  insert into public.mv_accounts (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  insert into public.mv_members (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  if exists (select 1 from public.qtv_emails q where lower(q.email) = lower(v_email)) then
    insert into public.user_roles (user_id, role)
    values (new.id, 'admin')
    on conflict (user_id, role) do nothing;
  end if;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Backfill: any existing account missing a row gets one.
insert into public.profiles (id, email, character_name)
select u.id, coalesce(u.email, ''), ''
from auth.users u
on conflict (id) do nothing;

insert into public.temple_accounts (user_id)
select u.id from auth.users u
on conflict (user_id) do nothing;

insert into public.mv_accounts (user_id)
select u.id from auth.users u
on conflict (user_id) do nothing;

insert into public.mv_members (user_id)
select u.id from auth.users u
on conflict (user_id) do nothing;

insert into public.user_roles (user_id, role)
select u.id, 'admin'
from auth.users u
join public.qtv_emails q on lower(q.email) = lower(coalesce(u.email, ''))
on conflict (user_id, role) do nothing;