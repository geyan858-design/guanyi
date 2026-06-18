-- 3D 经络交互：十二脏腑数据表（含图片 URL、默认圆球位置）
-- 由 npm run meridian-images 自动生成 upsert SQL，也可手动执行本迁移建表

create table if not exists public.meridian_organs (
  id text primary key,
  name text not null unique,
  meridian text not null,
  body_part text not null,
  peak_time text not null,
  element text not null,
  description text not null,
  acupoint text not null,
  acupoint_effect text not null,
  massage text not null,
  image_url text,
  default_pos_x numeric not null default 50,
  default_pos_y numeric not null default 50,
  sphere_class text not null default 'bg-primary/90',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.meridian_organs enable row level security;

create policy "meridian_organs_select_public"
  on public.meridian_organs for select
  to anon, authenticated
  using (true);
