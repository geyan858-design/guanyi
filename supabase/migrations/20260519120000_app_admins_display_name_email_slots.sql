-- 管理员：支持邮箱或显示名（full_name）；同一规范邮箱最多 3 个 auth 账号

-- ---------------------------------------------------------------------------
-- app_admins：由 email 主键扩展为邮箱 / 显示名 二选一
-- ---------------------------------------------------------------------------

create table if not exists public.app_admins_new (
  id uuid primary key default gen_random_uuid(),
  email text unique,
  display_name text unique,
  constraint app_admins_has_identity check (email is not null or display_name is not null)
);

insert into public.app_admins_new (email)
select email from public.app_admins
on conflict (email) do nothing;

drop table if exists public.app_admins cascade;

alter table public.app_admins_new rename to app_admins;

alter table public.app_admins enable row level security;

create policy "app_admins_select_own_email"
  on public.app_admins for select
  to authenticated
  using (
    email is not null
    and lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );

insert into public.app_admins (display_name)
values ('tubumin)(guan')
on conflict (display_name) do nothing;

-- ---------------------------------------------------------------------------
-- 同一邮箱（规范地址）最多 3 个账号
-- ---------------------------------------------------------------------------

create or replace function public.normalize_canonical_email(p_email text)
returns text
language sql
immutable
as $$
  select lower(trim(coalesce(p_email, '')));
$$;

create table if not exists public.email_account_slots (
  id uuid primary key default gen_random_uuid(),
  canonical_email text not null,
  slot smallint not null check (slot between 1 and 3),
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (canonical_email, slot),
  unique (user_id)
);

create index if not exists idx_email_account_slots_canonical
  on public.email_account_slots (canonical_email);

alter table public.email_account_slots enable row level security;

create policy "email_account_slots_select_own"
  on public.email_account_slots for select
  to authenticated
  using (user_id = auth.uid());

-- 注册前查询剩余名额（前端展示用）
create or replace function public.can_register_canonical_email(p_email text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select count(*) < 3
  from public.email_account_slots
  where canonical_email = public.normalize_canonical_email(p_email);
$$;

grant execute on function public.can_register_canonical_email(text) to anon, authenticated;

create or replace function public.get_canonical_email_slot_count(p_email text)
returns int
language sql
stable
security definer
set search_path = public
as $$
  select count(*)::int
  from public.email_account_slots
  where canonical_email = public.normalize_canonical_email(p_email);
$$;

grant execute on function public.get_canonical_email_slot_count(text) to anon, authenticated;

-- 新用户写入槽位；超过 3 个则拒绝（需 signUp 时传 user_metadata.canonical_email）
create or replace function public.handle_new_user_email_slot()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_canonical text;
  v_next_slot int;
  v_count int;
begin
  v_canonical := public.normalize_canonical_email(
    coalesce(new.raw_user_meta_data ->> 'canonical_email', new.email)
  );
  if v_canonical = '' then
    return new;
  end if;

  select count(*)::int, coalesce(max(slot), 0)
  into v_count, v_next_slot
  from public.email_account_slots
  where canonical_email = v_canonical;

  if v_count >= 3 then
    raise exception '该邮箱已达注册上限（最多 3 个账号）';
  end if;

  v_next_slot := v_next_slot + 1;

  insert into public.email_account_slots (canonical_email, slot, user_id)
  values (v_canonical, v_next_slot, new.id);

  return new;
end;
$$;

drop trigger if exists on_auth_user_email_slot on auth.users;
create trigger on_auth_user_email_slot
  after insert on auth.users
  for each row
  execute function public.handle_new_user_email_slot();

-- ---------------------------------------------------------------------------
-- 刷新 herb / submission 相关策略中的管理员判断
-- ---------------------------------------------------------------------------

create or replace function public.is_app_admin()
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.app_admins a
    where (
      a.email is not null
      and lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    )
    or (
      a.display_name is not null
      and a.display_name = coalesce(auth.jwt() -> 'user_metadata' ->> 'full_name', '')
    )
  );
$$;

drop policy if exists "herb_submissions_select_own_or_admin" on public.herb_submissions;
create policy "herb_submissions_select_own_or_admin"
  on public.herb_submissions for select
  to authenticated
  using (user_id = auth.uid() or public.is_app_admin());

drop policy if exists "herb_submissions_update_admin" on public.herb_submissions;
create policy "herb_submissions_update_admin"
  on public.herb_submissions for update
  to authenticated
  using (public.is_app_admin())
  with check (public.is_app_admin());

drop policy if exists "herbs_insert_admin" on public.herbs;
create policy "herbs_insert_admin"
  on public.herbs for insert
  to authenticated
  with check (public.is_app_admin());
