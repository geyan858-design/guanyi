-- 智能药箱：药品详情 + 时令推荐

alter table public.medicine_items add column if not exists slug text;
alter table public.medicine_items add column if not exists batch_no text;
alter table public.medicine_items add column if not exists expiry_label text;
alter table public.medicine_items add column if not exists expiry_status text default 'safe';
alter table public.medicine_items add column if not exists description text;
alter table public.medicine_items add column if not exists sort_order int not null default 0;
alter table public.medicine_items add column if not exists published boolean not null default true;

create unique index if not exists idx_medicine_items_slug on public.medicine_items (slug);

create table if not exists public.medicine_box_tips (
  id text primary key,
  solar_term_index int not null check (solar_term_index >= 0 and solar_term_index <= 23),
  badge text not null default '',
  title text not null,
  summary text not null default '',
  image_url text,
  link_path text,
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_medicine_box_tips_term on public.medicine_box_tips (solar_term_index, sort_order);

alter table public.medicine_box_tips enable row level security;

drop policy if exists "medicine_box_tips_select_public" on public.medicine_box_tips;
create policy "medicine_box_tips_select_public"
  on public.medicine_box_tips for select
  to anon, authenticated
  using (published = true);

drop policy if exists "medicine_items_select_public" on public.medicine_items;
create policy "medicine_items_select_public"
  on public.medicine_items for select
  to anon, authenticated
  using (published = true);
