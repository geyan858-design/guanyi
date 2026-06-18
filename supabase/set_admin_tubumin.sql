-- ============================================================
-- 将 tubumin)(guan 设为管理员
-- 在 Supabase Dashboard → SQL Editor 中整段粘贴执行
-- ============================================================

-- 若尚未执行 20260519120000 迁移，先扩展 app_admins 表（可重复执行）
do $$
begin
  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public'
      and table_name = 'app_admins'
      and column_name = 'display_name'
  ) then
    create table public.app_admins_new (
      id uuid primary key default gen_random_uuid(),
      email text unique,
      display_name text unique,
      constraint app_admins_has_identity check (email is not null or display_name is not null)
    );

    insert into public.app_admins_new (email)
    select email from public.app_admins
    on conflict (email) do nothing;

    drop table public.app_admins cascade;
    alter table public.app_admins_new rename to app_admins;

    alter table public.app_admins enable row level security;

    create policy "app_admins_select_own_email"
      on public.app_admins for select
      to authenticated
      using (
        email is not null
        and lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
      );
  end if;
end $$;

-- 刷新管理员判断函数（支持邮箱或 full_name 昵称）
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

-- 写入管理员（昵称须与注册时 full_name 完全一致）
insert into public.app_admins (display_name)
values ('tubumin)(guan')
on conflict (display_name) do nothing;

-- 验证
select id, email, display_name
from public.app_admins
where display_name = 'tubumin)(guan';
