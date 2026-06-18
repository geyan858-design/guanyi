-- 自动生成：消息中心
-- 生成时间: 2026-06-18T16:52:33.811Z
-- 请先执行 supabase/migrations/20260618200000_messages_center.sql

-- 可选：清理无 slug 的旧种子数据
-- delete from public.messages where slug is null;

insert into public.messages (
  slug, type, title, time_label, content, link_path, sort_order, published
) values
  ('msg-maoshi-water', '养生提醒', '卯时饮水提醒', '今天 · 05:15', '卯时已到，宜饮温水。大肠经当令，此刻晨起空腹饮水可润燥利肠。', '/practice', 0, true),
  ('msg-solar-term-update', '系统通知', '节气专题更新', '今天 · 08:00', '当前节气养生内容已同步，可在「探索 → 节气推荐」查看当令饮食与穿着指南。', '/discovery', 1, true),
  ('msg-featured-spring', '系统通知', '今日精选上新', '昨天 · 09:30', '《顺应春风：春季排毒全指南》已发布，涵盖起居、饮食、导引与情志调摄。', '/featured/spring-detox-guide', 2, true),
  ('msg-recipe-new', '系统通知', '膳食工坊更新', '昨天 · 12:00', '本周主推「枸杞菊花养肝粥」，另有香椿拌豆腐、山药红枣汤等时令食谱。', '/discovery', 3, true),
  ('msg-doctor-tips', '系统通知', '名医妙招专栏', '2 天前 · 14:20', '「名医妙招」已收录 8 则时令养生妙招，欢迎前往阅读、点赞与收藏。', '/doctor-tips', 4, true),
  ('msg-community-like', '社区互动', '食谱获赞', '3 天前 · 18:45', '林小小点赞了你的食谱「枸杞菊花养肝粥」。', null, 5, true),
  ('msg-community-comment', '社区互动', '妙招新评论', '4 天前 · 20:10', '用户「青禾」在「春季养肝三步法」下留言：按方试了一周，睡眠有改善。', '/doctor-tips', 6, true),
  ('msg-wushi-rest', '养生提醒', '午时小憩', '今天 · 12:30', '午时宜小憩 15 分钟，心肾相交，勿过睡以免昏沉。可在「养生实践」勾选完成。', '/practice', 7, true),
  ('msg-you-foot-bath', '养生提醒', '酉时泡脚', '昨天 · 19:00', '酉时肾经当令，温水泡脚 15 分钟，微汗即止，助眠养肾。', '/practice', 8, true),
  ('msg-formula-carousel', '系统通知', '经典方剂库', '5 天前 · 11:00', '六味地黄丸、逍遥散等经典名方已上线，含现代药理解读，可在「时令 → 经典方剂」浏览。', '/formula', 9, true),
  ('msg-herb-cabinet', '系统通知', '本草百科扩充', '1 周前 · 16:00', '解表药、清热药、补益药、理气药四大药柜持续更新，欢迎提交药柜投稿。', '/encyclopedia', 10, true),
  ('msg-welcome', '系统通知', '欢迎使用观颐', '1 周前 · 10:00', '观颐以二十四节气为纲，融汇经络、本草、膳食与实践。愿您四时顺养，身心康宁。', null, 11, true)
on conflict (slug) do update set
  type = excluded.type, title = excluded.title, time_label = excluded.time_label,
  content = excluded.content, link_path = excluded.link_path,
  sort_order = excluded.sort_order, published = excluded.published;

select slug, type, title, time_label from public.messages order by sort_order;