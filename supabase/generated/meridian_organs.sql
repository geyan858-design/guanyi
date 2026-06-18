-- 自动生成：3D 经络完整数据（含 image_url）
-- 生成时间: 2026-06-17T11:53:21.469Z
-- 请先执行迁移 supabase/migrations/20260617130000_meridian_organs.sql
-- 再整段复制到 Supabase SQL Editor 执行

insert into public.meridian_organs (
  id, name, meridian, body_part, peak_time, element, description,
  acupoint, acupoint_effect, massage, image_url,
  default_pos_x, default_pos_y, sphere_class, sort_order
) values
  ('lung', '肺', '手太阴肺经', '胸廓上部 · 肩臂内侧', '寅时 03:00–05:00', '金', '主气司呼吸，通调水道，朝百脉。春季易犯咳喘，宜深呼吸与轻扩胸。', '太渊（LU9）', '宣肺止咳，通脉活络', '拇指按揉太渊 2–3 分钟，配合深慢呼吸', '/meridian/lung.png', 38, 22, 'bg-sky-400/90 shadow-sky-500/30', 1),
  ('large-intestine', '大肠', '手阳明大肠经', '食指桡侧 · 前臂外侧 · 面颊', '卯时 05:00–07:00', '金', '传化糟粕，与肺相表里。晨起宜饮温水，助肠道蠕动。', '合谷（LI4）', '疏风解表，通腑调气', '拇指按压合谷，酸胀为度，左右各 1–2 分钟', '/meridian/large-intestine.png', 72, 28, 'bg-emerald-400/90 shadow-emerald-500/30', 2),
  ('stomach', '胃', '足阳明胃经', '面部 · 胸腹前正侧 · 下肢前侧', '辰时 07:00–09:00', '土', '受纳腐熟水谷，为多气多血之经。早餐宜温软，忌过饱生冷。', '足三里（ST36）', '健脾和胃，扶正培元', '顺时针揉腹后点按足三里，每侧 3 分钟', '/meridian/stomach.png', 50, 38, 'bg-amber-400/90 shadow-amber-500/30', 3),
  ('spleen', '脾', '足太阴脾经', '足大趾内侧 · 小腿内侧 · 胸腹', '巳时 09:00–11:00', '土', '主运化、统血、升清。湿困则困重，宜健脾祛湿、少思过虑。', '三阴交（SP6）', '健脾化湿，调血安神', '拇指按揉三阴交，由内向外推脾经', '/meridian/spleen.png', 42, 48, 'bg-yellow-500/90 shadow-yellow-600/30', 4),
  ('heart', '心', '手少阴心经', '腋窝 · 前臂掌侧 · 掌心', '午时 11:00–13:00', '火', '主血脉、藏神。午间宜小憩，避免剧烈扰动与过喜过怒。', '神门（HT7）', '宁心安神，清心除烦', '午睡前轻按神门，配合 4-7-8 呼吸', '/meridian/heart.png', 48, 32, 'bg-rose-400/90 shadow-rose-500/30', 5),
  ('small-intestine', '小肠', '手太阳小肠经', '小指尺侧 · 肩背 · 面颊耳前', '未时 13:00–15:00', '火', '受盛化物，泌别清浊。午后宜轻活动，助消化吸收。', '后溪（SI3）', '清心安神，舒筋活络', '滚压后溪穴，并舒展肩背', '/meridian/small-intestine.png', 58, 42, 'bg-orange-400/90 shadow-orange-500/30', 6),
  ('bladder', '膀胱', '足太阳膀胱经', '目内眦 · 背腰 · 腿后 · 小趾外侧', '申时 15:00–17:00', '水', '主贮尿，行于背项。久坐伤腰，宜伸背按委中、承山。', '委中（BL40）', '舒筋通络，腰背委中求', '点按委中或沿膀胱经拍打背腰', '/meridian/bladder.png', 50, 55, 'bg-blue-400/90 shadow-blue-500/30', 7),
  ('kidney', '肾', '足少阴肾经', '足底 · 内踝 · 胸腹 · 腰脊', '酉时 17:00–19:00', '水', '藏精主骨生髓，为先天之本。傍晚宜温养，早卧少耗精。', '涌泉（KI1）', '引火归元，滋肾固本', '睡前搓热涌泉，或温灸 5–10 分钟', '/meridian/kidney.png', 46, 78, 'bg-indigo-500/90 shadow-indigo-600/30', 8),
  ('pericardium', '心包', '手厥阴心包经', '胸胁 · 前臂中线 · 掌心', '戌时 19:00–21:00', '火', '代心受邪，护心主静。晚间宜收神，少刷屏幕多静养。', '内关（PC6）', '宽胸理气，宁心止呕', '双拇指交替按压内关 3 分钟', '/meridian/pericardium.png', 54, 34, 'bg-pink-400/90 shadow-pink-500/30', 9),
  ('sanjiao', '三焦', '手少阳三焦经', '无名指 · 肩项 · 耳侧 · 面颊', '亥时 21:00–23:00', '火', '总司气化，通调水道。亥时宜入睡，助三焦自调。', '外关（TE5）', '疏表清热，通利三焦', '按揉外关，配合热水泡脚', '/meridian/sanjiao.png', 62, 26, 'bg-violet-400/90 shadow-violet-500/30', 10),
  ('gallbladder', '胆', '足少阳胆经', '目外眦 · 胁肋 · 腿外侧', '子时 23:00–01:00', '木', '主决断，与肝相表里。子时宜深睡，疏泄不畅易胁痛。', '风池（GB20）', '疏风清热，清利头目', '双手拇指揉风池，沿胆经轻叩胁肋', '/meridian/gallbladder.png', 66, 36, 'bg-lime-500/90 shadow-lime-600/30', 11),
  ('liver', '肝', '足厥阴肝经', '足大趾 · 内踝前 · 胁肋 · 目', '丑时 01:00–03:00', '木', '主疏泄、藏血、开窍于目。春养肝，忌郁怒，宜舒展与早睡。', '太冲（LR3）', '疏肝理气，平肝潜阳', '由太冲向行间推揉，力度和缓', '/meridian/liver.png', 56, 52, 'bg-green-500/90 shadow-green-600/30', 12)
on conflict (id) do update set
  name = excluded.name,
  meridian = excluded.meridian,
  body_part = excluded.body_part,
  peak_time = excluded.peak_time,
  element = excluded.element,
  description = excluded.description,
  acupoint = excluded.acupoint,
  acupoint_effect = excluded.acupoint_effect,
  massage = excluded.massage,
  image_url = excluded.image_url,
  default_pos_x = excluded.default_pos_x,
  default_pos_y = excluded.default_pos_y,
  sphere_class = excluded.sphere_class,
  sort_order = excluded.sort_order;

select id, name, image_url from public.meridian_organs order by sort_order;