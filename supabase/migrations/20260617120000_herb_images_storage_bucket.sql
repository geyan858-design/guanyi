-- 可选：若使用 npm run herb-images -- --upload 上传到 Storage，需先执行本迁移
-- 本地 public/herbs 方案无需此文件

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'herb-images',
  'herb-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

create policy "herb_images_public_read"
  on storage.objects for select
  to public
  using (bucket_id = 'herb-images');
