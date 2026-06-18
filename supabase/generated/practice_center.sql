-- 自动生成：养生实践中心
-- 生成时间: 2026-06-18T16:45:43.389Z
-- 请先执行 supabase/migrations/20260618190000_practice_center.sql

insert into public.practice_tasks (
  slug, block_key, block_title, hour_label, hour_range, period,
  title, subtitle, hint, description, sort_order, published
) values
  ('practice-kechi-36', 'block-morning-mao', '晨起固齿疏头', '卯时', '5:00-7:00', 'morning', '叩齿三十六次', '36 次', '上下牙轻叩，唾液咽下，固肾生津。', null, 0, true),
  ('practice-shutou-100', 'block-morning-mao', '晨起固齿疏头', '卯时', '5:00-7:00', 'morning', '梳头一百次', '100 次', '由额至项，十指指腹梳头，宣通太阳经。', null, 1, true),
  ('practice-warm-water', 'block-morning-mao', '晨起固齿疏头', '卯时', '5:00-7:00', 'morning', '空腹饮温开水', '200ml', '大肠经当令，温水润燥利肠，忌冰水。', null, 2, true),
  ('practice-ziwu-nap', 'block-noon-wu', '午间调养', '午时', '11:00-13:00', 'noon', '子午觉（小憩 15 分钟）', '15 分钟', '心肾相交，微睡即可，过长反困。', null, 3, true),
  ('practice-neiguan', 'block-noon-wu', '午间调养', '午时', '11:00-13:00', 'noon', '按揉内关穴', '各 2 分钟', '腕横纹上 2 寸，两筋之间，宽胸理气。', null, 4, true),
  ('practice-evening-walk', 'block-evening-you', '酉时肾经', '酉时', '17:00-19:00', 'evening', '慢走', '20 分钟', '肾经当令，缓行助气，微汗即止。', null, 5, true),
  ('practice-foot-bath', 'block-evening-you', '酉时肾经', '酉时', '17:00-19:00', 'evening', '温水泡脚', '15 分钟', '水温 40℃ 左右，泡至微微出汗，助眠养肾。', null, 6, true)
on conflict (slug) do update set
  block_key = excluded.block_key, block_title = excluded.block_title,
  hour_label = excluded.hour_label, hour_range = excluded.hour_range,
  period = excluded.period, title = excluded.title, subtitle = excluded.subtitle,
  hint = excluded.hint, description = excluded.description,
  sort_order = excluded.sort_order, published = excluded.published;

insert into public.practice_seasonal_specials (
  id, solar_term_index, badge, title, summary, steps, action_label, duration_minutes, sort_order, published
) values
  ('special-lichun-tea', 0, '立春特供', '升阳茶：陈皮生姜枣', '立春阳气初生，取陈皮 3g、生姜 2 片、红枣 3 枚，沸水焖 10 分钟，上午温饮，助阳气升发而不燥。', '["材料洗净，红枣去核","沸水 300ml 焖 10 分钟","上午温饮，忌空腹大量"]'::jsonb, '开始冲泡', 10, 0, true),
  ('special-yushui-congee', 1, '雨水特供', '健脾粥：山药薏米粥', '雨水湿困脾土，山药 50g、薏米 30g 同煮粥，早晚温食，健脾利湿。', '["薏米浸泡 2 小时","与山药同煮 40 分钟","少糖少油，温热食用"]'::jsonb, '查看步骤', 45, 1, true),
  ('special-jingzhe-tea', 2, '惊蛰特供', '疏肝茶：玫瑰陈皮饮', '惊蛰肝气易动，玫瑰花 3g、陈皮 3g 泡水，舒缓胁胀、烦躁。', '["玫瑰、陈皮温水轻洗","沸水冲泡，盖焖 5 分钟","日 1 杯，经前减量"]'::jsonb, '开始冲泡', 5, 2, true),
  ('special-chunfen-tea', 3, '春分特供', '柔肝茶：野菊枸杞茶', '取野菊 5g、枸杞 3g，温水冲泡。于春分时节缓缓啜饮，以平肝气、润目。', '["菊花、枸杞温水冲洗","80℃ 水冲泡 5 分钟","小口慢饮，避免烫口"]'::jsonb, '开始冲泡', 5, 3, true),
  ('special-qingming-eye', 4, '清明特供', '明目操：远近交替望', '肝开窍于目，清明花粉多。每 30 分钟远眺 5 分钟，再按揉睛明、太阳各 1 分钟。', '["窗外观远 5 分钟","按揉睛明 1 分钟","按揉太阳穴 1 分钟"]'::jsonb, '开始练习', 7, 4, true),
  ('special-guyu-foot', 5, '谷雨特供', '祛湿足浴：艾叶生姜汤', '谷雨湿重，艾叶 15g、生姜 3 片煮水泡脚 15 分钟，温经祛湿，睡前为宜。', '["艾叶生姜煮水 10 分钟","兑至 40℃ 左右","泡足 15 分钟，擦干保暖"]'::jsonb, '开始泡脚', 25, 5, true),
  ('special-lixia-heart', 6, '立夏特供', '养心小憩：午时静卧', '立夏心气当旺，午间静卧 15～20 分钟，避大汗与暴晒，护心阴。', '["餐后 30 分钟再小憩","闭目静卧 15 分钟","醒后缓起，饮温水"]'::jsonb, '开始计时', 15, 6, true),
  ('special-mangzhong-tea', 8, '芒种特供', '防暑茶：荷叶山楂饮', '芒种忙种易耗气，荷叶 5g、山楂 6g 代茶，清热解暑、开胃消食。', '["材料冲洗","沸水冲泡 8 分钟","温凉皆可，勿过浓"]'::jsonb, '开始冲泡', 8, 8, true)
on conflict (id) do update set
  solar_term_index = excluded.solar_term_index, badge = excluded.badge,
  title = excluded.title, summary = excluded.summary, steps = excluded.steps,
  action_label = excluded.action_label, duration_minutes = excluded.duration_minutes,
  sort_order = excluded.sort_order, published = excluded.published;

select slug, title, period from public.practice_tasks order by sort_order;
select id, badge, solar_term_index from public.practice_seasonal_specials order by sort_order;