-- 为本草详情补充“功能主治（详细）”独立字段
alter table if exists public.herbs
add column if not exists indication text;

comment on column public.herbs.indication is '本草详情页功能主治详细文案，优先于 effect 展示';
