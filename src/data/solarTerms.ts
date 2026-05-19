/**
 * 二十四节气：展示顺序为传统「立春起序」立春 → … → 大寒。
 * 当前节气判定：按公历交节日期（以 2026 年权威表为主，并衔接 2025 末与 2027 年初边界）。
 * 精确到时分的天文定义以紫金山/香港天文台为准；此处仅用日期，足够首页展示。
 */

export type SolarTerm = {
  /** 立春为 0 … 大寒为 23 */
  index: number;
  name: string;
  /** 简要释义 */
  meaning: string;
  /** 气候与物候 */
  phenology: string;
  /** 养生要点 */
  wellness: string;
  /** 饮食起居提示（短句列表） */
  tips: string[];
};

/** 立春为首，共 24 项，顺序固定 */
export const SOLAR_TERMS_ORDER: SolarTerm[] = [
  {
    index: 0,
    name: '立春',
    meaning: '阳气始生，万物复苏，为二十四节气之首。',
    phenology: '东风解冻，蛰虫始振，鱼陟负冰。',
    wellness: '宜疏肝理气、夜卧早起；忌暴怒、过食辛辣。',
    tips: ['食味省酸增甘，以养脾气', '适度舒展筋骨，助阳气升发', '春捂秋冻，勿骤减衣'],
  },
  {
    index: 1,
    name: '雨水',
    meaning: '冰雪融化，雨水增多，地气渐暖。',
    phenology: '獭祭鱼，候雁北，草木萌动。',
    wellness: '调养脾胃，防湿邪困脾。',
    tips: ['饮食清淡温软', '注意腹部与下肢保暖', '可食山药、薏米以健脾利湿'],
  },
  {
    index: 2,
    name: '惊蛰',
    meaning: '春雷乍动，蛰虫苏醒，生机勃发。',
    phenology: '桃始华，仓庚鸣，鹰化为鸠。',
    wellness: '养肝祛风，调畅情志；过敏体质注意防风花粉。',
    tips: ['早睡早起', '少酸多甘', '可做舒缓导引，忌大汗当风'],
  },
  {
    index: 3,
    name: '春分',
    meaning: '昼夜均分，阴阳相半，仲春之节。',
    phenology: '玄鸟至，雷乃发声，始电。',
    wellness: '平调阴阳，勿偏寒热；情绪宜平和。',
    tips: ['作息规律', '户外活动适度', '饮食寒热均衡'],
  },
  {
    index: 4,
    name: '清明',
    meaning: '天清地明，桐始华，踏青扫墓之期。',
    phenology: '桐始华，田鼠化为鴽，虹始见。',
    wellness: '清肝明目，防春困；过敏体质慎花粉。',
    tips: ['多食绿叶蔬菜', '忌过食发物', '外出戴帽防风'],
  },
  {
    index: 5,
    name: '谷雨',
    meaning: '雨生百谷，春将尽，夏将至。',
    phenology: '萍始生，鸣鸠拂其羽，戴胜降于桑。',
    wellness: '健脾祛湿，为入夏打基础。',
    tips: ['忌生冷油腻', '可食赤小豆、茯苓', '运动微汗即可'],
  },
  {
    index: 6,
    name: '立夏',
    meaning: '夏气始立，万物繁茂。',
    phenology: '蝼蝈鸣，蚯蚓出，王瓜生。',
    wellness: '养心气，午休片刻；忌大汗伤心。',
    tips: ['清淡少油', '忌贪凉饮冰', '午后小憩 15～30 分钟'],
  },
  {
    index: 7,
    name: '小满',
    meaning: '麦粒渐满，湿热渐盛。',
    phenology: '苦菜秀，靡草死，麦秋至。',
    wellness: '清热利湿，勿过用苦寒伤胃。',
    tips: ['多食瓜豆', '忌熬夜耗阴', '饮水少量多次'],
  },
  {
    index: 8,
    name: '芒种',
    meaning: '有芒之谷可种，忙收忙种。',
    phenology: '螳螂生，鵙始鸣，反舌无声。',
    wellness: '防暑湿，护心脾；午间减少剧烈活动。',
    tips: ['午养心静', '饮食忌肥甘厚味', '汗出及时更衣'],
  },
  {
    index: 9,
    name: '夏至',
    meaning: '日北至，昼最长，一阴始生。',
    phenology: '鹿角解，蝉始鸣，半夏生。',
    wellness: '养阳护阴，夜卧早起；忌贪凉直吹。',
    tips: ['温水解暑', '忌冷水激身', '可食酸味以敛汗'],
  },
  {
    index: 10,
    name: '小暑',
    meaning: '暑气初盛，湿热交蒸。',
    phenology: '温风至，蟋蟀居壁，鹰乃学习。',
    wellness: '清心解暑，健脾利湿。',
    tips: ['绿豆、冬瓜适量', '忌空腹大量冷饮', '傍晚散步散热'],
  },
  {
    index: 11,
    name: '大暑',
    meaning: '一年中最热，伏天常见。',
    phenology: '腐草为萤，土润溽暑，大雨时行。',
    wellness: '防暑耗气，补充津液；老人小儿尤慎。',
    tips: ['三伏贴需遵医嘱', '忌大汗后立即冲凉', '居室通风防潮'],
  },
  {
    index: 12,
    name: '立秋',
    meaning: '秋气渐立，暑热未消，燥气渐起。',
    phenology: '凉风至，白露降，寒蝉鸣。',
    wellness: '润肺防燥，少辛增酸；仍防「秋老虎」。',
    tips: ['梨、百合、银耳适量', '忌辛辣烧烤', '早睡早起收神气'],
  },
  {
    index: 13,
    name: '处暑',
    meaning: '暑气至此而止，早晚转凉。',
    phenology: '鹰乃祭鸟，天地始肃，禾乃登。',
    wellness: '调和肺胃，适度「贴秋膘」勿过量。',
    tips: ['增减衣物防温差', '运动以微汗为度', '忌过食肥甘'],
  },
  {
    index: 14,
    name: '白露',
    meaning: '露凝而白，秋燥明显。',
    phenology: '鸿雁来，玄鸟归，群鸟养羞。',
    wellness: '润肺养阴，护关节；夜卧忌露肩。',
    tips: ['晨起温水', '可食芝麻、蜂蜜润燥', '忌露脐露踝'],
  },
  {
    index: 15,
    name: '秋分',
    meaning: '昼夜再均，秋气正中。',
    phenology: '雷始收声，蛰虫坯户，水始涸。',
    wellness: '平补阴阳，防秋郁。',
    tips: ['登高望远舒畅气机', '饮食温润', '作息规律'],
  },
  {
    index: 16,
    name: '寒露',
    meaning: '露气寒冷，将凝为霜。',
    phenology: '鸿雁来宾，雀入大水为蛤，菊有黄华。',
    wellness: '防寒燥，养肺肾；足部保暖。',
    tips: ['早睡养收', '忌露宿风餐', '可食核桃、栗子'],
  },
  {
    index: 17,
    name: '霜降',
    meaning: '气肃而凝，露结为霜。',
    phenology: '豺乃祭兽，草木黄落，蛰虫咸俯。',
    wellness: '平补润燥，护脾胃；准备入冬。',
    tips: ['忌生冷瓜果过量', '适度进补需辨证', '晨间注意保暖'],
  },
  {
    index: 18,
    name: '立冬',
    meaning: '冬气始立，万物收藏。',
    phenology: '水始冰，地始冻，雉入大水为蜃。',
    wellness: '补肾藏精，早卧晚起，必待日光。',
    tips: ['温补有度', '忌大汗散阳', '泡脚温水为宜'],
  },
  {
    index: 19,
    name: '小雪',
    meaning: '雪未大，地寒未深。',
    phenology: '虹藏不见，天气上升地气下降，闭塞而成冬。',
    wellness: '温养肾阳，防风寒。',
    tips: ['戴帽护头颈', '室内保湿', '忌过食燥热'],
  },
  {
    index: 20,
    name: '大雪',
    meaning: '雪盛矣，阴气盛极。',
    phenology: '鹖鴠不鸣，虎始交，荔挺出。',
    wellness: '进补需辨体质，配合运动防滞。',
    tips: ['萝卜顺气', '忌盲目大补', '午间晒太阳'],
  },
  {
    index: 21,
    name: '冬至',
    meaning: '阴极之至，阳气始生，昼最短夜最长。',
    phenology: '蚯蚓结，麋角解，水泉动。',
    wellness: '护肾养阳，静养为主；「冬至一阳生」。',
    tips: ['早睡晚起', '食温软易化', '可艾灸涌泉等需专业指导'],
  },
  {
    index: 22,
    name: '小寒',
    meaning: '冷气积久而寒，尚未极。',
    phenology: '雁北乡，鹊始巢，雉始雊。',
    wellness: '温肾驱寒，护心脑；老年人防跌倒。',
    tips: ['头胸足保暖', '忌晨起骤然外出受寒', '室内换气防闷'],
  },
  {
    index: 23,
    name: '大寒',
    meaning: '寒气之逆极，冬尽春将近。',
    phenology: '鸡乳，征鸟厉疾，水泽腹坚。',
    wellness: '敛藏精气，节制房事酒色；迎春过渡。',
    tips: ['饮食温而不燥', '适度活动关节', '调适情绪待立春'],
  },
];

/** 2025 年从立春起（衔接 2024 冬末用户少见，从 2025 立春起算） */
const TERM_START_2025: { y: number; m: number; d: number; index: number }[] = [
  { y: 2025, m: 2, d: 4, index: 0 },
  { y: 2025, m: 2, d: 18, index: 1 },
  { y: 2025, m: 3, d: 5, index: 2 },
  { y: 2025, m: 3, d: 20, index: 3 },
  { y: 2025, m: 4, d: 4, index: 4 },
  { y: 2025, m: 4, d: 20, index: 5 },
  { y: 2025, m: 5, d: 5, index: 6 },
  { y: 2025, m: 5, d: 21, index: 7 },
  { y: 2025, m: 6, d: 5, index: 8 },
  { y: 2025, m: 6, d: 21, index: 9 },
  { y: 2025, m: 7, d: 7, index: 10 },
  { y: 2025, m: 7, d: 22, index: 11 },
  { y: 2025, m: 8, d: 7, index: 12 },
  { y: 2025, m: 8, d: 23, index: 13 },
  { y: 2025, m: 9, d: 7, index: 14 },
  { y: 2025, m: 9, d: 23, index: 15 },
  { y: 2025, m: 10, d: 8, index: 16 },
  { y: 2025, m: 10, d: 23, index: 17 },
  { y: 2025, m: 11, d: 7, index: 18 },
  { y: 2025, m: 11, d: 22, index: 19 },
  { y: 2025, m: 12, d: 7, index: 20 },
  { y: 2025, m: 12, d: 21, index: 21 },
  { y: 2026, m: 1, d: 5, index: 22 },
  { y: 2026, m: 1, d: 20, index: 23 },
];

/** 2026–2027 交节（立春起续接 2026 春） */
const TERM_START_DATES: { y: number; m: number; d: number; index: number }[] = [
  { y: 2026, m: 2, d: 4, index: 0 },
  { y: 2026, m: 2, d: 18, index: 1 },
  { y: 2026, m: 3, d: 5, index: 2 },
  { y: 2026, m: 3, d: 20, index: 3 },
  { y: 2026, m: 4, d: 5, index: 4 },
  { y: 2026, m: 4, d: 20, index: 5 },
  { y: 2026, m: 5, d: 5, index: 6 },
  { y: 2026, m: 5, d: 21, index: 7 },
  { y: 2026, m: 6, d: 5, index: 8 },
  { y: 2026, m: 6, d: 21, index: 9 },
  { y: 2026, m: 7, d: 7, index: 10 },
  { y: 2026, m: 7, d: 23, index: 11 },
  { y: 2026, m: 8, d: 7, index: 12 },
  { y: 2026, m: 8, d: 23, index: 13 },
  { y: 2026, m: 9, d: 7, index: 14 },
  { y: 2026, m: 9, d: 23, index: 15 },
  { y: 2026, m: 10, d: 8, index: 16 },
  { y: 2026, m: 10, d: 23, index: 17 },
  { y: 2026, m: 11, d: 7, index: 18 },
  { y: 2026, m: 11, d: 22, index: 19 },
  { y: 2026, m: 12, d: 7, index: 20 },
  { y: 2026, m: 12, d: 22, index: 21 },
  { y: 2027, m: 1, d: 5, index: 22 },
  { y: 2027, m: 1, d: 20, index: 23 },
  { y: 2027, m: 2, d: 4, index: 0 },
];

/** 2027 春至 2028 立春前（与万年历大致对齐，便于 2027 年内判定） */
const TERM_START_2027: { y: number; m: number; d: number; index: number }[] = [
  { y: 2027, m: 2, d: 19, index: 1 },
  { y: 2027, m: 3, d: 6, index: 2 },
  { y: 2027, m: 3, d: 21, index: 3 },
  { y: 2027, m: 4, d: 5, index: 4 },
  { y: 2027, m: 4, d: 20, index: 5 },
  { y: 2027, m: 5, d: 6, index: 6 },
  { y: 2027, m: 5, d: 21, index: 7 },
  { y: 2027, m: 6, d: 6, index: 8 },
  { y: 2027, m: 6, d: 22, index: 9 },
  { y: 2027, m: 7, d: 7, index: 10 },
  { y: 2027, m: 7, d: 23, index: 11 },
  { y: 2027, m: 8, d: 8, index: 12 },
  { y: 2027, m: 8, d: 23, index: 13 },
  { y: 2027, m: 9, d: 8, index: 14 },
  { y: 2027, m: 9, d: 23, index: 15 },
  { y: 2027, m: 10, d: 8, index: 16 },
  { y: 2027, m: 10, d: 24, index: 17 },
  { y: 2027, m: 11, d: 8, index: 18 },
  { y: 2027, m: 11, d: 22, index: 19 },
  { y: 2027, m: 12, d: 7, index: 20 },
  { y: 2027, m: 12, d: 22, index: 21 },
  { y: 2028, m: 1, d: 6, index: 22 },
  { y: 2028, m: 1, d: 21, index: 23 },
  { y: 2028, m: 2, d: 4, index: 0 },
];

function atNoonLocal(y: number, m: number, d: number) {
  return new Date(y, m - 1, d, 12, 0, 0).getTime();
}

const BOUNDARIES: { t: number; index: number }[] = [
  ...TERM_START_2025.map((x) => ({ t: atNoonLocal(x.y, x.m, x.d), index: x.index })),
  ...TERM_START_DATES.map((x) => ({ t: atNoonLocal(x.y, x.m, x.d), index: x.index })),
  ...TERM_START_2027.map((x) => ({ t: atNoonLocal(x.y, x.m, x.d), index: x.index })),
].sort((a, b) => a.t - b.t);

/**
 * 给定本地日期，返回当前所处节气在「立春为首」数组中的下标 0..23。
 * 规则：已过的「交节日」中最后一个所对应的节气（以当日正午为界，与日期展示一致）。
 */
export function getSolarTermIndexForDate(date = new Date()): number {
  const t = date.getTime();
  let lo = 0;
  let hi = BOUNDARIES.length - 1;
  let ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (BOUNDARIES[mid].t <= t) {
      ans = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  if (ans < 0) return 23;
  return BOUNDARIES[ans].index;
}

export function getSolarTermByIndex(i: number): SolarTerm {
  const n = ((i % 24) + 24) % 24;
  return SOLAR_TERMS_ORDER[n];
}

type SolarTermBoundary = {
  t: number;
  index: number;
};

export type SolarTermRange = {
  start: Date;
  end: Date | null;
};

function formatMonthDay(date: Date): string {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  return `${m}月${d}日`;
}

function findBoundaryPosByTime(t: number): number {
  let lo = 0;
  let hi = BOUNDARIES.length - 1;
  let ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (BOUNDARIES[mid].t <= t) {
      ans = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return ans;
}

function findNearestBoundaryByIndex(index: number, referenceTime: number): number {
  let best = -1;
  let bestDelta = Number.POSITIVE_INFINITY;
  for (let i = 0; i < BOUNDARIES.length; i += 1) {
    if (BOUNDARIES[i].index !== index) continue;
    const delta = Math.abs(BOUNDARIES[i].t - referenceTime);
    if (delta < bestDelta) {
      bestDelta = delta;
      best = i;
    }
  }
  return best;
}

function boundaryToRange(pos: number): SolarTermRange {
  const safePos = Math.max(0, Math.min(BOUNDARIES.length - 1, pos));
  const start = new Date(BOUNDARIES[safePos].t);
  const next = BOUNDARIES[safePos + 1];
  const end = next ? new Date(next.t - 24 * 60 * 60 * 1000) : null;
  return { start, end };
}

export function getSolarTermRangeForDate(date = new Date()): SolarTermRange {
  const pos = findBoundaryPosByTime(date.getTime());
  if (pos < 0) return boundaryToRange(0);
  return boundaryToRange(pos);
}

export function getSolarTermRangeByIndex(index: number, date = new Date()): SolarTermRange {
  const normalized = ((index % 24) + 24) % 24;
  const pos = findNearestBoundaryByIndex(normalized, date.getTime());
  if (pos < 0) return getSolarTermRangeForDate(date);
  return boundaryToRange(pos);
}

export function formatSolarTermRangeLabel(range: SolarTermRange): string {
  if (!range.end) return `${formatMonthDay(range.start)} 起`;
  return `${formatMonthDay(range.start)} - ${formatMonthDay(range.end)}`;
}

const DIET_GUIDES: Record<number, string[]> = {
  0: ['宜温和升发：香椿、豆苗、韭菜少量入菜', '主食可加小米或糙米，减少精制甜点', '晨起温水一杯，少冷饮与夜宵'],
  1: ['健脾祛湿：山药、薏米、茯苓可轮换煮粥', '少油少盐，避免连续重口外卖', '可加少量陈皮姜丝，护胃驱寒湿'],
  2: ['护肝防风：芹菜、菠菜、胡萝卜适量', '过敏体质减少海鲜辛辣同食', '饮食七分饱，避免宵夜加重内热'],
  3: ['寒热平衡：荤素搭配不过偏', '可用百合莲子小米粥安神和中', '咖啡与浓茶适量，避免过度提神'],
  4: ['清肝明目：荠菜、菠菜、豌豆苗优先', '少食“发物”与油炸，减轻上火', '外出踏青后补温水，避免冷饮直灌'],
  5: ['入夏前健脾：赤小豆、扁豆、冬瓜汤', '甜食和奶茶频率下降，减湿热负担', '午后可淡盐水少量补液'],
  6: ['养心清淡：番茄、苦瓜、豆腐搭配', '冰镇饮品减量，防胃寒与腹泻', '午餐可加鱼禽蛋，晚餐不宜过饱'],
  7: ['清热利湿：丝瓜、黄瓜、绿豆适量', '少炸烤重辣，防湿热困脾', '出汗后先温水再进食，不空腹猛吃冷品'],
  8: ['忙种时节补气：山药、南瓜、鸡胸肉', '主食粗细搭配，避免只吃水果代餐', '午后少量坚果，避免高糖零食'],
  9: ['夏至护阴：酸梅汤少糖版可适量', '多汤粥与蒸煮，少煎炸上火', '晚间不贪凉夜宵，防脾胃受损'],
  10: ['小暑解暑：冬瓜海带汤、绿豆百合粥', '冷饮控制在小份且不空腹', '补水分次进行，避免一次性灌水'],
  11: ['大暑防耗气：西红柿鸡蛋汤、藕汤', '可少量盐分与电解质饮品补汗', '避免辛辣火锅频繁，减轻心火'],
  12: ['立秋润燥：梨、银耳、百合、蜂蜜水', '减少烧烤与过辣，防口干咽燥', '“贴秋膘”以优质蛋白替代高油脂'],
  13: ['处暑过渡：莲藕、鸭肉、菌菇类可选', '早餐可温粥，晚餐不过晚不过重', '控制酒精摄入，保护肝胃'],
  14: ['白露润肺：芝麻、杏仁、山药适量', '生冷瓜果勿过量，防腹泻', '可加炖梨或银耳羹，缓解秋燥'],
  15: ['秋分平补：杂粮饭配时蔬与鱼肉', '辛辣油腻逐步减量，保持肠胃平稳', '晚间可温牛奶或小米粥助眠'],
  16: ['寒露温润：核桃、栗子、胡萝卜入菜', '晨起先热食，少空腹冷奶咖', '火锅可吃但减少重辣重油蘸料'],
  17: ['霜降护脾胃：南瓜、红薯、牛肉汤', '水果选择常温，避免冰镇', '进补遵循“少量多次”，防积滞'],
  18: ['立冬温补：羊肉萝卜汤、山药炖鸡', '搭配绿叶菜，避免只补不清', '晚餐提早，睡前不再加餐'],
  19: ['小雪养肾：黑芝麻、黑豆、核桃适量', '减少生冷沙拉与冰品', '可用姜枣茶温中，但不宜过甜'],
  20: ['大雪进补：牛羊肉与根茎类平衡搭配', '高嘌呤与高脂并进要控制频率', '午间热汤热粥优先，晚餐清淡收尾'],
  21: ['冬至养阳：饺子汤圆适量不过量', '主食可选杂粮，缓解节庆过食', '多吃深色蔬菜，补充纤维与微量元素'],
  22: ['小寒御寒：姜葱蒜适量入菜驱寒', '早餐热粥热汤，提高晨间代谢', '避免空腹咖啡与冷饮刺激胃部'],
  23: ['大寒收藏：炖菜、煲汤、杂粮粥为主', '减少腌制重咸食物，保护心肾', '春节前后聚餐控制总量，留有消化余地'],
};

const CLOTHING_GUIDES: Record<number, string[]> = {
  0: ['春捂优先，薄羽绒/风衣可暂不急收', '重点护颈与腰腹，防倒春寒', '出门分层穿搭，便于中午减衣'],
  1: ['雨水增多，备防水外套与防滑鞋', '裤脚与袜子保持干燥，防湿寒入侵', '室内外温差大，随身薄开衫'],
  2: ['风大花粉期，外出可戴口罩与薄围巾', '早晚加一层挡风层，避免直吹', '运动后及时更换汗湿衣物'],
  3: ['昼夜均衡但温差仍在，采用“内薄外轻”', '短袖可备但不建议全天单穿', '春游时备帽子防风晒'],
  4: ['清明多雨，轻便防雨壳层优先', '鞋袜两套轮换，防潮保暖', '晨晚体感偏凉，外套别过早撤掉'],
  5: ['谷雨湿度上升，选速干透气材质', '注意膝踝保暖，避免久坐受凉', '备轻薄雨具与替换袜'],
  6: ['立夏可换轻薄衣物，但空调房加披肩', '通勤选透气面料，减少闷汗', '午后户外注意防晒帽'],
  7: ['小满闷热，衣物以吸湿排汗为主', '避免长时间穿不透气紧身裤', '出汗后先擦干再进空调房'],
  8: ['芒种劳作多，穿宽松速干上衣', '帽檐与防晒袖可减少日晒耗气', '雨后及时更换潮湿鞋袜'],
  9: ['夏至炎热，浅色宽松衣物更舒适', '室内空调别直吹肩颈与膝关节', '夜间薄毯护腹防凉'],
  10: ['小暑持续高温，备替换T恤防汗浸', '外出优先防晒衣+遮阳帽', '晚归后勿立即冷水冲澡'],
  11: ['大暑极热，选择轻薄透气且速干面料', '长时间户外需遮阳伞与冰感毛巾', '室内维持适中空调温度，防冷热交替'],
  12: ['立秋“秋老虎”仍在，继续轻薄但备薄外套', '早晚加衣，午间可减衣', '颈肩与腹部不宜久露'],
  13: ['处暑转凉，通勤可加薄针织层', '清晨夜晚长裤更稳妥', '运动后及时擦汗换衣防风邪'],
  14: ['白露后晨晚偏凉，重点护脚踝', '睡衣厚度上调半档，防夜凉', '外出可备薄围巾护颈'],
  15: ['秋分温差明显，分层穿搭最实用', '中午可减外层，傍晚及时加回', '办公室常备披肩防空调凉'],
  16: ['寒露起加厚外套，防风性能优先', '少穿露踝鞋，袜子保暖透气', '晨练建议戴薄手套帽子'],
  17: ['霜降接近初冬，可换呢外套或轻棉服', '腰腹背部与关节重点保暖', '雨天防湿防滑并重'],
  18: ['立冬进入保暖模式，内层贴身吸湿', '外层防风防寒，减少冷风直灌', '睡前保暖袜或温足更舒适'],
  19: ['小雪风寒增强，帽子围巾手套逐步启用', '避免久穿潮鞋，保持足部温暖', '室内采暖时穿可增减的薄层'],
  20: ['大雪时节建议羽绒+保暖内层组合', '外出久站可加护膝与加绒袜', '室内外切换及时调整防出汗着凉'],
  21: ['冬至后重在护阳，头颈背腹不可受寒', '节日外出穿着保暖与活动性兼顾', '夜间睡衣与被褥厚度适度升级'],
  22: ['小寒极冷，优先高领/围巾防寒风', '手脚易冷者可加暖贴但避免低温烫伤', '清晨外出前先室内活动再出门'],
  23: ['大寒防寒到位同时避免过闷出汗', '拜年出行采用可拆卸分层穿搭', '回家后及时换下寒湿外衣保持干暖'],
};

export function getDietGuideByIndex(index: number): string[] {
  const normalized = ((index % 24) + 24) % 24;
  return DIET_GUIDES[normalized] ?? DIET_GUIDES[0];
}

export function getClothingGuideByIndex(index: number): string[] {
  const normalized = ((index % 24) + 24) % 24;
  return CLOTHING_GUIDES[normalized] ?? CLOTHING_GUIDES[0];
}
