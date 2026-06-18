-- 名医养生妙招：正文内容 + 点赞、评论、回复、评论点赞
-- 由 npm run doctor-tips 自动生成 upsert SQL

create table if not exists public.doctor_tips (
  id text primary key,
  title text not null,
  doctor_name text not null default '',
  doctor_title text not null default '',
  summary text not null default '',
  content text not null default '',
  season text not null default '通用',
  tags jsonb not null default '[]'::jsonb,
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_doctor_tips_sort on public.doctor_tips (sort_order);

create table if not exists public.doctor_tip_likes (
  user_id uuid not null references auth.users (id) on delete cascade,
  tip_id text not null references public.doctor_tips (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, tip_id)
);

create index if not exists idx_doctor_tip_likes_tip on public.doctor_tip_likes (tip_id);

create table if not exists public.doctor_tip_comments (
  id uuid primary key default gen_random_uuid(),
  tip_id text not null references public.doctor_tips (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  parent_id uuid references public.doctor_tip_comments (id) on delete cascade,
  content text not null check (char_length(trim(content)) > 0),
  created_at timestamptz not null default now()
);

create index if not exists idx_doctor_tip_comments_tip on public.doctor_tip_comments (tip_id, created_at);
create index if not exists idx_doctor_tip_comments_parent on public.doctor_tip_comments (parent_id);

create table if not exists public.doctor_tip_comment_likes (
  user_id uuid not null references auth.users (id) on delete cascade,
  comment_id uuid not null references public.doctor_tip_comments (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, comment_id)
);

create index if not exists idx_doctor_tip_comment_likes_comment on public.doctor_tip_comment_likes (comment_id);

alter table public.doctor_tips enable row level security;
alter table public.doctor_tip_likes enable row level security;
alter table public.doctor_tip_comments enable row level security;
alter table public.doctor_tip_comment_likes enable row level security;

create policy "doctor_tips_select_public"
  on public.doctor_tips for select to anon, authenticated
  using (published = true);

create policy "doctor_tip_likes_select_public"
  on public.doctor_tip_likes for select to anon, authenticated using (true);

create policy "doctor_tip_likes_insert_own"
  on public.doctor_tip_likes for insert to authenticated
  with check (auth.uid() = user_id);

create policy "doctor_tip_likes_delete_own"
  on public.doctor_tip_likes for delete to authenticated
  using (auth.uid() = user_id);

create policy "doctor_tip_comments_select_public"
  on public.doctor_tip_comments for select to anon, authenticated using (true);

create policy "doctor_tip_comments_insert_own"
  on public.doctor_tip_comments for insert to authenticated
  with check (auth.uid() = user_id);

create policy "doctor_tip_comments_delete_own"
  on public.doctor_tip_comments for delete to authenticated
  using (auth.uid() = user_id);

create policy "doctor_tip_comment_likes_select_public"
  on public.doctor_tip_comment_likes for select to anon, authenticated using (true);

create policy "doctor_tip_comment_likes_insert_own"
  on public.doctor_tip_comment_likes for insert to authenticated
  with check (auth.uid() = user_id);

create policy "doctor_tip_comment_likes_delete_own"
  on public.doctor_tip_comment_likes for delete to authenticated
  using (auth.uid() = user_id);
