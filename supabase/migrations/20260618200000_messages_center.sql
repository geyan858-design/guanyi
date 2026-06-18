-- 消息中心：稳定 slug + 排序 + 跳转链接

alter table public.messages add column if not exists slug text;
alter table public.messages add column if not exists link_path text;
alter table public.messages add column if not exists sort_order int not null default 0;
alter table public.messages add column if not exists published boolean not null default true;

create unique index if not exists idx_messages_slug on public.messages (slug);

-- 确保公开可读（若已存在则跳过）
drop policy if exists "messages_select_public" on public.messages;
create policy "messages_select_public"
  on public.messages for select
  to anon, authenticated
  using (published = true);
