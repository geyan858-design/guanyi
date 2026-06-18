export type MessageType = '养生提醒' | '系统通知' | '社区互动';

export type MessageCatalogItem = {
  id: string;
  type: MessageType;
  title: string;
  timeLabel: string;
  content: string;
  /** 可选：点击消息跳转路径 */
  linkPath?: string;
  sortOrder: number;
};

export const MESSAGES_CATALOG: MessageCatalogItem[] = [
  {
    id: 'msg-maoshi-water',
    type: '养生提醒',
    title: '卯时饮水提醒',
    timeLabel: '今天 · 05:15',
    content: '卯时已到，宜饮温水。大肠经当令，此刻晨起空腹饮水可润燥利肠。',
    linkPath: '/practice',
    sortOrder: 0,
  },
  {
    id: 'msg-solar-term-update',
    type: '系统通知',
    title: '节气专题更新',
    timeLabel: '今天 · 08:00',
    content: '当前节气养生内容已同步，可在「探索 → 节气推荐」查看当令饮食与穿着指南。',
    linkPath: '/discovery',
    sortOrder: 1,
  },
  {
    id: 'msg-featured-spring',
    type: '系统通知',
    title: '今日精选上新',
    timeLabel: '昨天 · 09:30',
    content: '《顺应春风：春季排毒全指南》已发布，涵盖起居、饮食、导引与情志调摄。',
    linkPath: '/featured/spring-detox-guide',
    sortOrder: 2,
  },
  {
    id: 'msg-recipe-new',
    type: '系统通知',
    title: '膳食工坊更新',
    timeLabel: '昨天 · 12:00',
    content: '本周主推「枸杞菊花养肝粥」，另有香椿拌豆腐、山药红枣汤等时令食谱。',
    linkPath: '/discovery',
    sortOrder: 3,
  },
  {
    id: 'msg-doctor-tips',
    type: '系统通知',
    title: '名医妙招专栏',
    timeLabel: '2 天前 · 14:20',
    content: '「名医妙招」已收录 8 则时令养生妙招，欢迎前往阅读、点赞与收藏。',
    linkPath: '/doctor-tips',
    sortOrder: 4,
  },
  {
    id: 'msg-community-like',
    type: '社区互动',
    title: '食谱获赞',
    timeLabel: '3 天前 · 18:45',
    content: '林小小点赞了你的食谱「枸杞菊花养肝粥」。',
    sortOrder: 5,
  },
  {
    id: 'msg-community-comment',
    type: '社区互动',
    title: '妙招新评论',
    timeLabel: '4 天前 · 20:10',
    content: '用户「青禾」在「春季养肝三步法」下留言：按方试了一周，睡眠有改善。',
    linkPath: '/doctor-tips',
    sortOrder: 6,
  },
  {
    id: 'msg-wushi-rest',
    type: '养生提醒',
    title: '午时小憩',
    timeLabel: '今天 · 12:30',
    content: '午时宜小憩 15 分钟，心肾相交，勿过睡以免昏沉。可在「养生实践」勾选完成。',
    linkPath: '/practice',
    sortOrder: 7,
  },
  {
    id: 'msg-you-foot-bath',
    type: '养生提醒',
    title: '酉时泡脚',
    timeLabel: '昨天 · 19:00',
    content: '酉时肾经当令，温水泡脚 15 分钟，微汗即止，助眠养肾。',
    linkPath: '/practice',
    sortOrder: 8,
  },
  {
    id: 'msg-formula-carousel',
    type: '系统通知',
    title: '经典方剂库',
    timeLabel: '5 天前 · 11:00',
    content: '六味地黄丸、逍遥散等经典名方已上线，含现代药理解读，可在「时令 → 经典方剂」浏览。',
    linkPath: '/formula',
    sortOrder: 9,
  },
  {
    id: 'msg-herb-cabinet',
    type: '系统通知',
    title: '本草百科扩充',
    timeLabel: '1 周前 · 16:00',
    content: '解表药、清热药、补益药、理气药四大药柜持续更新，欢迎提交药柜投稿。',
    linkPath: '/encyclopedia',
    sortOrder: 10,
  },
  {
    id: 'msg-welcome',
    type: '系统通知',
    title: '欢迎使用观颐',
    timeLabel: '1 周前 · 10:00',
    content: '观颐以二十四节气为纲，融汇经络、本草、膳食与实践。愿您四时顺养，身心康宁。',
    sortOrder: 11,
  },
];

export function getMessageById(id: string): MessageCatalogItem | undefined {
  return MESSAGES_CATALOG.find((m) => m.id === id);
}
