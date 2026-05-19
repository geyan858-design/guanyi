-- 本草百科：自定义药柜 + 用户上传待审 + 管理员审核入库
-- 执行后请在 SQL Editor 将管理员邮箱写入 public.app_admins，例如：
-- insert into public.app_admins (email) values ('you@example.com') on conflict do nothing;

create table if not exists public.app_admins (
  email text primary key
);

create table if not exists public.herb_cabinets (
  id uuid primary key default gen_random_uuid(),
  title text not null unique,
  sort_order int not null default 100,
  created_at timestamptz not null default now()
);

create table if not exists public.herb_submissions (
  id uuid primary key default gen_random_uuid(),
  cabinet_title text not null,
  name text not null,
  latin text,
  effect text,
  image_url text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  admin_note text,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_herb_submissions_status on public.herb_submissions (status);
create index if not exists idx_herb_submissions_user on public.herb_submissions (user_id);

alter table public.app_admins enable row level security;
alter table public.herb_cabinets enable row level security;
alter table public.herb_submissions enable row level security;

-- 管理员表：仅允许读取「自己的邮箱」这一行，供 RLS 子查询判断；请勿把敏感数据放此表
create policy "app_admins_select_own_email"
  on public.app_admins for select
  to authenticated
  using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

-- 自定义药柜：公开可读；登录用户可新建
create policy "herb_cabinets_select_public"
  on public.herb_cabinets for select
  to anon, authenticated
  using (true);

create policy "herb_cabinets_insert_authenticated"
  on public.herb_cabinets for insert
  to authenticated
  with check (true);

-- 上传：本人可插入；本人可看自己的；管理员可看全部
create policy "herb_submissions_insert_own"
  on public.herb_submissions for insert
  to authenticated
  with check (user_id = auth.uid());

create policy "herb_submissions_select_own_or_admin"
  on public.herb_submissions for select
  to authenticated
  using (
    user_id = auth.uid()
    or exists (
      select 1
      from public.app_admins a
      where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    )
  );

create policy "herb_submissions_update_admin"
  on public.herb_submissions for update
  to authenticated
  using (
    exists (
      select 1
      from public.app_admins a
      where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    )
  )
  with check (
    exists (
      select 1
      from public.app_admins a
      where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    )
  );

-- 审核通过后写入 herbs：仅管理员可插入
create policy "herbs_insert_admin"
  on public.herbs for insert
  to authenticated
  with check (
    exists (
      select 1
      from public.app_admins a
      where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    )
  );
