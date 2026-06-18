-- 自动生成：二十四节气背景图
-- 生成时间: 2026-06-18T09:22:18.384Z
-- 请先执行迁移 supabase/migrations/20260618120000_solar_terms.sql
-- 再整段复制到 Supabase SQL Editor 执行

insert into public.solar_terms (index, name, background_url) values
  (0, '立春', '/solar-terms/lichun.png'),
  (1, '雨水', '/solar-terms/yushui.png'),
  (2, '惊蛰', '/solar-terms/jingzhe.png'),
  (3, '春分', '/solar-terms/chunfen.png'),
  (4, '清明', '/solar-terms/qingming.png'),
  (5, '谷雨', '/solar-terms/guyu.png'),
  (6, '立夏', '/solar-terms/lixia.png'),
  (7, '小满', '/solar-terms/xiaoman.png'),
  (8, '芒种', '/solar-terms/mangzhong.png'),
  (9, '夏至', '/solar-terms/xiazhi.png'),
  (10, '小暑', '/solar-terms/xiaoshu.png'),
  (11, '大暑', '/solar-terms/dashu.png'),
  (12, '立秋', '/solar-terms/liqiu.png'),
  (13, '处暑', '/solar-terms/chushu.png'),
  (14, '白露', '/solar-terms/bailu.png'),
  (15, '秋分', '/solar-terms/qiufen.png'),
  (16, '寒露', '/solar-terms/hanlu.png'),
  (17, '霜降', '/solar-terms/shuangjiang.png'),
  (18, '立冬', '/solar-terms/lidong.png'),
  (19, '小雪', '/solar-terms/xiaoxue.png'),
  (20, '大雪', '/solar-terms/daxue.png'),
  (21, '冬至', '/solar-terms/dongzhi.png'),
  (22, '小寒', '/solar-terms/xiaohan.png'),
  (23, '大寒', '/solar-terms/dahan.png')
on conflict (index) do update set
  name = excluded.name,
  background_url = excluded.background_url;

select index, name, background_url from public.solar_terms order by index;