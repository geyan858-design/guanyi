-- 养生实践中心：每日任务详情 + 节气特供

-- 扩展既有 practice_tasks（保留 uuid id 与 practice_logs 兼容，新增 slug 作稳定业务键）
alter table public.practice_tasks add column if not exists slug text;
alter table public.practice_tasks add column if not exists block_key text;
alter table public.practice_tasks add column if not exists block_title text;
alter table public.practice_tasks add column if not exists hour_label text;
alter table public.practice_tasks add column if not exists hour_range text;
alter table public.practice_tasks add column if not exists hint text;
alter table public.practice_tasks add column if not exists description text;
alter table public.practice_tasks add column if not exists sort_order int not null default 0;
alter table public.practice_tasks add column if not exists published boolean not null default true;

create unique index if not exists idx_practice_tasks_slug on public.practice_tasks (slug);

create table if not exists public.practice_seasonal_specials (
  id text primary key,
  solar_term_index int not null check (solar_term_index >= 0 and solar_term_index <= 23),
  badge text not null default '',
  title text not null,
  summary text not null default '',
  steps jsonb not null default '[]'::jsonb,
  action_label text not null default '开始',
  duration_minutes int,
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_practice_seasonal_term on public.practice_seasonal_specials (solar_term_index, sort_order);

alter table public.practice_seasonal_specials enable row level security;

drop policy if exists "practice_seasonal_specials_select_public" on public.practice_seasonal_specials;
create policy "practice_seasonal_specials_select_public"
  on public.practice_seasonal_specials for select
  to anon, authenticated
  using (published = true);
