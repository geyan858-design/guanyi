-- 今日精选 / 往期文章 + 膳食工坊详情字段

create table if not exists public.featured_articles (
  id text primary key,
  title text not null,
  subtitle text not null default '',
  summary text not null default '',
  content text not null default '',
  category text not null default '医理',
  author_name text not null default '',
  author_title text not null default '',
  read_minutes int not null default 5,
  cover_url text,
  is_today boolean not null default false,
  sort_order int not null default 0,
  published_at date,
  created_at timestamptz not null default now()
);

create index if not exists idx_featured_articles_today on public.featured_articles (is_today, sort_order);

alter table public.featured_articles enable row level security;

drop policy if exists "featured_articles_select_public" on public.featured_articles;
create policy "featured_articles_select_public"
  on public.featured_articles for select
  to anon, authenticated
  using (true);

alter table public.recipes add column if not exists summary text;
alter table public.recipes add column if not exists description text;
alter table public.recipes add column if not exists ingredients jsonb default '[]'::jsonb;
alter table public.recipes add column if not exists steps jsonb default '[]'::jsonb;
alter table public.recipes add column if not exists duration_minutes int;
alter table public.recipes add column if not exists servings text;
alter table public.recipes add column if not exists nature text;
alter table public.recipes add column if not exists tags jsonb default '[]'::jsonb;
alter table public.recipes add column if not exists sort_order int default 0;
