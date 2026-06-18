-- 二十四节气背景图（首页轮播卡片）
-- 由 npm run solar-term-images 自动生成 upsert SQL，也可手动执行本迁移建表

create table if not exists public.solar_terms (
  index int primary key check (index >= 0 and index <= 23),
  name text not null unique,
  background_url text,
  created_at timestamptz not null default now()
);

alter table public.solar_terms enable row level security;

create policy "solar_terms_select_public"
  on public.solar_terms for select
  to anon, authenticated
  using (true);
