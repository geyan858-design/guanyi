-- 观颐：示例种子数据（在迁移 `20260407120000_guanyi_core.sql` 执行之后，于 Supabase SQL Editor 中运行；可重复执行）
-- slug 与前端 fallback id 对齐（如 herb-renshen），便于从百科跳转详情。

insert into public.herbs (name, latin, latin_name, tag, slug, image_url, category)
select * from (values
  ('麻黄', '麻黄（Ephedrae Herba）', '麻黄（Ephedrae Herba）', '发汗解表', 'herb-mahuang',
   'https://lh3.googleusercontent.com/aida-public/AB6AXuBwV2drnDhyDHKEzTaaAyrHIdp7tnXmirnKdP-uEUqTyYDpepHkd2JZ_iWUsA8kbJOrJcBvFGQQ8dkqnTHdEspf1AKQORShBpHNHazHRZZO0Y3APBC2LTit1Zu4fGAQ3Q8ygu7PPvMbo7CX3CB76eYJPddLnMKiCJC4QYh9-COmwOEfYAPFIZYlj79Gt1WYZYuboylWh5Wwp53JwUE3eqhPa24TmS-fUUPqPEXNkQa5Z5SFKFabJIFbmNsASMPOGrRyUNXwvles4Mmn',
   '解表药'),
  ('人参', '人参（Ginseng Radix）', '人参（Ginseng Radix）', '大补元气', 'herb-renshen',
   'https://lh3.googleusercontent.com/aida-public/AB6AXuBwV2drnDhyDHKEzTaaAyrHIdp7tnXmirnKdP-uEUqTyYDpepHkd2JZ_iWUsA8kbJOrJcBvFGQQ8dkqnTHdEspf1AKQORShBpHNHazHRZZO0Y3APBC2LTit1Zu4fGAQ3Q8ygu7PPvMbo7CX3CB76eYJPddLnMKiCJC4QYh9-COmwOEfYAPFIZYlj79Gt1WYZYuboylWh5Wwp53JwUE3eqhPa24TmS-fUUPqPEXNkQa5Z5SFKFabJIFbmNsASMPOGrRyUNXwvles4Mmn',
   '补益药'),
  ('枸杞子', '枸杞子（Lycii Fructus）', '枸杞子（Lycii Fructus）', '滋补肝肾', 'herb-gouqi',
   'https://lh3.googleusercontent.com/aida-public/AB6AXuAreqo9rcc_O780IgM258lh_ApJr38X-dGgC3JKbbh83H1HsV9fTScZ0ZhEXhtcRBXe6gPPzYUv5uoK-pLEaXf4CFkBDkAn1PJkMgEYzbudF40lKqs2yf_Jd3qLRC6rBnhgtsE4h1Q_C9Mw9RNdlg_IIv7f6kInulhS1SxjZei-7cS_MV-ZNNhkjN5GGEI5WPcD71yzuGXEary8yXjp4aN6CrNfDvqfW8XSE6i3THI2bnmejsNrKnxn3oLB-q168201mqAZ_F5VhlnK',
   '清热药'),
  ('灵芝', '灵芝（Ganoderma）', '灵芝（Ganoderma）', '补气安神', 'herb-lingzhi',
   'https://lh3.googleusercontent.com/aida-public/AB6AXuBap6z0A2zYAzN8RKrAYumgO5GXdRAVnh6Uzf5Qd5G9FofU5_VbVkbxqggwKKKbZ_gJhiMP8nfdf-QrjL7jtVpaBXXh5hsZjSt24JzN2O_v_DbQvu9vN9N0CS_kxWxxGwmVpjBZPjG_oo_8RBcKyfEvv4pmib3_2ZYboxdOtGNsjzhjnIfd08ogadX9W9MmhG0VB04CpnI1xcyB4xssxqfIjy6bLV5YuFW1OHqM8NOVHckYPv_QNRoHgQjvAOS7J5TUNWyB2l5w2Hn1',
   '补益药'),
  ('当归', '当归（Angelicae Sinensis）', '当归（Angelicae Sinensis）', '补血活血', 'herb-danggui',
   'https://lh3.googleusercontent.com/aida-public/AB6AXuA2Y6nQnZ7F3x8ioCjB18-cAkwylNKmNYIcPiJCi47l5zGc5v0Va-_hrPe7KGEJPTZDP6Mtx7oTFH-rFP7NXu0aDWUiwTjnNSAw-RIgjBbNfohs8XysfOm8ZduBoxyq3zbYjTYv8HHEeQxnanQYwKfhlzKK2F36xYpyWm9dNIfsNHNxinVCYTUT6f5l_OHeblihc6Do9sWvkXN1S62LUqMsNPi8pc_Aj12jj0ORYj2hGNH7iOG5mOpWdRKCcSIoDKPj26nyeWLnPkq6',
   '理气药')
) as v(name, latin, latin_name, tag, slug, image_url, category)
where not exists (select 1 from public.herbs h where h.slug = v.slug);

-- 已为旧数据补全药柜大类（若 slug 已存在但 category 为空，执行一次即可）
update public.herbs h
set category = v.category
from (values
  ('herb-mahuang', '解表药'),
  ('herb-renshen', '补益药'),
  ('herb-gouqi', '清热药'),
  ('herb-lingzhi', '补益药'),
  ('herb-danggui', '理气药')
) as v(slug, category)
where h.slug = v.slug and (h.category is null or trim(h.category) = '');

insert into public.recipes (name, title, tag, slug, image_url)
select * from (values
  ('枸杞菊花养肝粥', '枸杞菊花养肝粥', '本周主推', 'recipe-gouqi-zhou',
   'https://lh3.googleusercontent.com/aida-public/AB6AXuAreqo9rcc_O780IgM258lh_ApJr38X-dGgC3JKbbh83H1HsV9fTScZ0ZhEXhtcRBXe6gPPzYUv5uoK-pLEaXf4CFkBDkAn1PJkMgEYzbudF40lKqs2yf_Jd3qLRC6rBnhgtsE4h1Q_C9Mw9RNdlg_IIv7f6kInulhS1SxjZei-7cS_MV-ZNNhkjN5GGEI5WPcD71yzuGXEary8yXjp4aN6CrNfDvqfW8XSE6i3THI2bnmejsNrKnxn3oLB-q168201mqAZ_F5VhlnK')
) as v(name, title, tag, slug, image_url)
where not exists (select 1 from public.recipes r where r.slug = v.slug);

insert into public.messages (type, title, time_label, content)
select * from (values
  ('养生提醒'::text, '养生提醒', '今天 · 05:15', '卯时已到，宜饮温水。'),
  ('系统通知', '系统通知', '昨天 · 10:30', '「惊蛰」专题已更新。')
) as v(type, title, time_label, content)
where not exists (
  select 1 from public.messages m where m.title = v.title and m.time_label = v.time_label
);

insert into public.practice_tasks (period, title, subtitle)
select * from (values
  ('morning'::text, '叩齿三十六次', '36 次'),
  ('evening', '温水泡脚', null::text)
) as v(period, title, subtitle)
where not exists (select 1 from public.practice_tasks t where t.title = v.title);

insert into public.medicine_items (name, spec, tag, category)
select * from (values
  ('板蓝根', '10g × 12袋', '清热', '内服'),
  ('枸杞子', '500g 散装', '补益', '慢病')
) as v(name, spec, tag, category)
where not exists (select 1 from public.medicine_items m where m.name = v.name and m.spec = v.spec);
