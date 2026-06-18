/** 自动生成，请勿手改。运行 npm run solar-term-images 更新 */
export const SOLAR_TERM_BACKGROUND_URLS: Record<number, string | null> = {
  0: '/solar-terms/lichun.png', // 立春
  1: '/solar-terms/yushui.png', // 雨水
  2: '/solar-terms/jingzhe.png', // 惊蛰
  3: '/solar-terms/chunfen.png', // 春分
  4: '/solar-terms/qingming.png', // 清明
  5: '/solar-terms/guyu.png', // 谷雨
  6: '/solar-terms/lixia.png', // 立夏
  7: '/solar-terms/xiaoman.png', // 小满
  8: '/solar-terms/mangzhong.png', // 芒种
  9: '/solar-terms/xiazhi.png', // 夏至
  10: '/solar-terms/xiaoshu.png', // 小暑
  11: '/solar-terms/dashu.png', // 大暑
  12: '/solar-terms/liqiu.png', // 立秋
  13: '/solar-terms/chushu.png', // 处暑
  14: '/solar-terms/bailu.png', // 白露
  15: '/solar-terms/qiufen.png', // 秋分
  16: '/solar-terms/hanlu.png', // 寒露
  17: '/solar-terms/shuangjiang.png', // 霜降
  18: '/solar-terms/lidong.png', // 立冬
  19: '/solar-terms/xiaoxue.png', // 小雪
  20: '/solar-terms/daxue.png', // 大雪
  21: '/solar-terms/dongzhi.png', // 冬至
  22: '/solar-terms/xiaohan.png', // 小寒
  23: '/solar-terms/dahan.png', // 大寒
};

export function getSolarTermBackgroundUrl(index: number): string | null {
  const n = ((index % 24) + 24) % 24;
  return SOLAR_TERM_BACKGROUND_URLS[n] ?? null;
}
