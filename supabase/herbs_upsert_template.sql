-- 新增 / 更新本草模板（可直接在 Supabase SQL Editor 执行）
-- 用法：
-- 1) 复制一段 values (...)，按药材逐条填写
-- 2) name 建议唯一；若你已有 slug，请保持稳定，方便详情链接与去重
-- 3) highlights 必须是 4 个关键词，顺序为 [上, 右, 下, 左]

insert into public.herbs (
  name,
  latin,
  latin_name,
  tag,
  effect,
  category,
  image_url,
  img,
  slug,
  nature,
  meridian,
  indication,
  caution,
  highlights
)
select
  v.name,
  v.latin,
  v.latin_name,
  v.tag,
  v.effect,
  v.category,
  v.image_url,
  v.img,
  v.slug,
  v.nature,
  v.meridian,
  v.indication,
  v.caution,
  v.highlights
from (
  values
  -- ====== 示例（请替换为你的药材）======
  (
    '柴胡',
    'Bupleuri Radix',
    null,
    '疏肝解郁',
    '和解表里，疏肝解郁，升举阳气',
    '理气药',
    'https://<your-project-ref>.supabase.co/storage/v1/object/sign/BenCaoBaiKe%20image/LiQiYao/chaihu.jpg?<token>',
    null,
    'herb-chaihu',
    '苦、辛，微寒',
    '归肝、胆经',
    '和解少阳，疏肝解郁，升举阳气。用于少阳证寒热往来、胸胁苦满、口苦咽干，及肝郁气滞所致月经不调、胸闷胁痛等。',
    '阴虚阳亢、肝阳上亢者慎用；用量与配伍请遵医嘱。',
    array['和解', '疏肝', '升阳', '解郁']::text[]
  )
  -- ====== 继续追加更多药材，按上面格式复制 ======
) as v(
  name,
  latin,
  latin_name,
  tag,
  effect,
  category,
  image_url,
  img,
  slug,
  nature,
  meridian,
  indication,
  caution,
  highlights
)
on conflict (slug) do update
set
  name = excluded.name,
  latin = excluded.latin,
  latin_name = excluded.latin_name,
  tag = excluded.tag,
  effect = excluded.effect,
  category = excluded.category,
  image_url = excluded.image_url,
  img = excluded.img,
  nature = excluded.nature,
  meridian = excluded.meridian,
  indication = excluded.indication,
  caution = excluded.caution,
  highlights = excluded.highlights;

-- 若你的数据还没有 slug，建议先补 slug（一次性）：
-- update public.herbs
-- set slug = 'herb-' || regexp_replace(lower(name), '[^a-z0-9一-龥]+', '-', 'g')
-- where slug is null;
