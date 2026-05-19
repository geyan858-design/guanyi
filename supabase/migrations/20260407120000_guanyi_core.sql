-- 观颐：7 张业务表 + RLS（与 src/data/content.ts、userActions.ts 对齐）
-- 在 Supabase：SQL Editor 粘贴执行，或使用 supabase db push / CLI 迁移

-- ---------------------------------------------------------------------------
-- 公开内容（匿名与登录用户均可读）
-- ---------------------------------------------------------------------------

create table if not exists public.herbs (
  id uuid primary key default gen_random_uuid(),
  name text,
  latin text,
  latin_name text,
  tag text,
  effect text,
  category text,
  image_url text,
  img text,
  slug text unique,
  created_at timestamptz default now()
);

create table if not exists public.recipes (
  id uuid primary key default gen_random_uuid(),
  name text,
  title text,
  tag text,
  category text,
  image_url text,
  img text,
  slug text unique,
  created_at timestamptz default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  type text,
  title text,
  time text,
  time_label text,
  content text,
  description text,
  created_at timestamptz default now()
);

create table if not exists public.practice_tasks (
  id uuid primary key default gen_random_uuid(),
  period text check (period is null or period in ('morning', 'noon', 'evening')),
  title text,
  subtitle text,
  created_at timestamptz default now()
);

create table if not exists public.medicine_items (
  id uuid primary key default gen_random_uuid(),
  name text,
  spec text,
  specification text,
  tag text,
  effect text,
  category text,
  created_at timestamptz default now()
);

-- ---------------------------------------------------------------------------
-- 用户数据（依赖 auth.users）
-- ---------------------------------------------------------------------------

create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  entity_type text not null,
  entity_id text not null,
  title text,
  created_at timestamptz default now(),
  unique (user_id, entity_type, entity_id)
);

create index if not exists idx_favorites_user_id on public.favorites (user_id);

create table if not exists public.practice_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  task_id text not null,
  task_title text,
  done boolean not null default false,
  log_date date not null,
  created_at timestamptz default now(),
  unique (user_id, task_id, log_date)
);

create index if not exists idx_practice_logs_user_id on public.practice_logs (user_id);
create index if not exists idx_practice_logs_log_date on public.practice_logs (log_date);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.herbs enable row level security;
alter table public.recipes enable row level security;
alter table public.messages enable row level security;
alter table public.practice_tasks enable row level security;
alter table public.medicine_items enable row level security;
alter table public.favorites enable row level security;
alter table public.practice_logs enable row level security;

-- 内容表：所有人可读（anon + authenticated）
create policy "herbs_select_public"
  on public.herbs for select
  to anon, authenticated
  using (true);

create policy "recipes_select_public"
  on public.recipes for select
  to anon, authenticated
  using (true);

create policy "messages_select_public"
  on public.messages for select
  to anon, authenticated
  using (true);

create policy "practice_tasks_select_public"
  on public.practice_tasks for select
  to anon, authenticated
  using (true);

create policy "medicine_items_select_public"
  on public.medicine_items for select
  to anon, authenticated
  using (true);

-- favorites：仅本人
create policy "favorites_select_own"
  on public.favorites for select
  to authenticated
  using (auth.uid() = user_id);

create policy "favorites_insert_own"
  on public.favorites for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "favorites_update_own"
  on public.favorites for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "favorites_delete_own"
  on public.favorites for delete
  to authenticated
  using (auth.uid() = user_id);

-- practice_logs：仅本人
create policy "practice_logs_select_own"
  on public.practice_logs for select
  to authenticated
  using (auth.uid() = user_id);

create policy "practice_logs_insert_own"
  on public.practice_logs for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "practice_logs_update_own"
  on public.practice_logs for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "practice_logs_delete_own"
  on public.practice_logs for delete
  to authenticated
  using (auth.uid() = user_id);
