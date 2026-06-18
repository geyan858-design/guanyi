-- 经典方剂（首页「经典方剂」模块完整数据）
-- 由 npm run classic-formulas 自动生成 upsert SQL，也可手动执行本迁移建表

create table if not exists public.classic_formulas (
  id text primary key,
  sort_order int not null default 0,
  name text not null unique,
  source text not null,
  subtitle text not null,
  category text not null,
  indication text not null,
  composition text not null,
  herbs jsonb not null default '[]'::jsonb,
  pharmacology jsonb not null default '{}'::jsonb,
  case_study jsonb not null default '{}'::jsonb,
  preparation jsonb not null default '{}'::jsonb,
  cautions jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.classic_formulas enable row level security;

create policy "classic_formulas_select_public"
  on public.classic_formulas for select
  to anon, authenticated
  using (true);
