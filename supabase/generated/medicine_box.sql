-- 自动生成：智能药箱
-- 生成时间: 2026-06-18T17:08:11.069Z
-- 请先执行 supabase/migrations/20260618210000_medicine_box.sql

-- delete from public.medicine_items where slug is null;

insert into public.medicine_items (
  slug, name, spec, tag, effect, category, batch_no, expiry_label, expiry_status, description, sort_order, published
) values
  ('med-banlangen', '板蓝根颗粒', '10g × 12袋', '清热', '清热解毒，凉血利咽', '内服', '20220315', '已过期', 'expired', '用于风热感冒、咽喉肿痛。过期请勿服用。', 0, true),
  ('med-ganmaoling', '感冒灵颗粒', '9袋 × 2盒', '抗病毒', '解热镇痛', '内服', null, null, 'safe', null, 1, true),
  ('med-xiaochaihu', '小柴胡颗粒', '10g × 9袋', '和解', '疏肝和胃', '内服', null, '12天后过期', 'expiring', '适用于寒热往来、胸胁苦满。', 2, true),
  ('med-yinqiao', '银翘解毒片', '24片 × 1瓶', '辛凉', '疏风解表，清热解毒', '内服', null, null, 'safe', null, 3, true),
  ('med-huoxiang', '藿香正气水', '10ml × 10支', '祛湿', '解表化湿，理气和中', '内服', null, null, 'safe', null, 4, true),
  ('med-yunnan', '云南白药气雾剂', '85g + 30g', '止血', '活血散瘀，消肿止痛', '外用', null, null, 'safe', null, 5, true),
  ('med-wanhuayou', '万花油', '25ml', '活络', '清热除风，消肿止痛', '外用', null, null, 'safe', null, 6, true),
  ('med-dianfu', '碘伏消毒液', '100ml', '消毒', '皮肤黏膜消毒', '外用', null, null, 'safe', null, 7, true),
  ('med-xiaosuan', '硝酸甘油片', '0.5mg × 100片', '急救', '缓解心绞痛', '急救', null, null, 'safe', '舌下含服，避光密封保存。', 8, true),
  ('med-suhewan', '速效救心丸', '40mg × 50粒', '急救', '行气活血，祛瘀止痛', '急救', null, null, 'safe', null, 9, true),
  ('med-bandage', '家庭急救包', '纱布+棉签+胶带', '常备', '清创包扎', '急救', null, null, 'safe', null, 10, true),
  ('med-gouqi', '枸杞子', '500g 散装', '补益', '滋补肝肾，益精明目', '慢病', null, null, 'safe', null, 11, true),
  ('med-liuwei', '六味地黄丸', '200丸', '滋阴', '滋阴补肾', '慢病', null, null, 'safe', null, 12, true),
  ('med-huangqi', '黄芪颗粒', '15g × 10袋', '补气', '补气固表', '慢病', null, null, 'safe', null, 13, true),
  ('med-chuanbei', '川贝枇杷膏', '150ml', '润肺', '润肺化痰，止咳平喘', '慢病', null, null, 'safe', null, 14, true)
on conflict (slug) do update set
  name = excluded.name, spec = excluded.spec, tag = excluded.tag, effect = excluded.effect,
  category = excluded.category, batch_no = excluded.batch_no, expiry_label = excluded.expiry_label,
  expiry_status = excluded.expiry_status, description = excluded.description,
  sort_order = excluded.sort_order, published = excluded.published;

insert into public.medicine_box_tips (
  id, solar_term_index, badge, title, summary, image_url, link_path, sort_order, published
) values
  ('tip-lichun', 0, '立春', '升发养肝', '立春后宜少酸多甘，药箱可备柴胡类和解剂与温和补益品，避免过服大温大燥。', null, '/encyclopedia', 0, true),
  ('tip-chunfen', 3, '春分', '春季养肝', '春分昼夜均平，优先选择能疏肝理气的草本。菊花、枸杞、薄荷是本月药箱的极佳补充。', null, '/encyclopedia', 3, true),
  ('tip-mangzhong', 8, '芒种', '防暑祛湿', '芒种湿热渐盛，常备藿香正气、银翘解毒等，注意药品避光防潮与有效期管理。', null, '/encyclopedia', 8, true),
  ('tip-liqiu', 12, '立秋', '润燥养肺', '秋气当令，可备川贝枇杷膏、百合类润肺品；慢病用药遵医嘱规律服用。', null, '/encyclopedia', 12, true)
on conflict (id) do update set
  solar_term_index = excluded.solar_term_index, badge = excluded.badge,
  title = excluded.title, summary = excluded.summary, image_url = excluded.image_url,
  link_path = excluded.link_path, sort_order = excluded.sort_order, published = excluded.published;

select slug, name, category, expiry_status from public.medicine_items order by sort_order;
select id, badge, solar_term_index from public.medicine_box_tips order by sort_order;