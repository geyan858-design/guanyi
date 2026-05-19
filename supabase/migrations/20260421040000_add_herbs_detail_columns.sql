-- 本草详情扩展字段：可完全在 Supabase 维护
alter table if exists public.herbs add column if not exists nature text;
alter table if exists public.herbs add column if not exists meridian text;
alter table if exists public.herbs add column if not exists indication text;
alter table if exists public.herbs add column if not exists caution text;
alter table if exists public.herbs add column if not exists highlights text[];

comment on column public.herbs.nature is '性味，如：辛、微苦，温';
comment on column public.herbs.meridian is '归经，如：归肺、膀胱经';
comment on column public.herbs.indication is '功能主治详细文案';
comment on column public.herbs.caution is '使用禁忌';
comment on column public.herbs.highlights is '四个关键词，按 [上, 右, 下, 左] 顺序';
