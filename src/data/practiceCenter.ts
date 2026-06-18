/**
 * 养生实践中心：每日任务 + 节气特供
 */
export type PracticePeriod = 'morning' | 'noon' | 'evening';

export type PracticeTaskDef = {
  id: string;
  blockKey: string;
  blockTitle: string;
  hourLabel: string;
  hourRange: string;
  period: PracticePeriod;
  title: string;
  subtitle?: string;
  hint?: string;
  description?: string;
  sortOrder: number;
};

export type PracticeSeasonalSpecial = {
  id: string;
  /** 0=立春 … 23=大寒，对应 solarTerms 下标 */
  solarTermIndex: number;
  badge: string;
  title: string;
  summary: string;
  steps: string[];
  actionLabel: string;
  durationMinutes?: number;
  sortOrder: number;
};

export const PRACTICE_TASKS: PracticeTaskDef[] = [
  {
    id: 'practice-kechi-36',
    blockKey: 'block-morning-mao',
    blockTitle: '晨起固齿疏头',
    hourLabel: '卯时',
    hourRange: '5:00-7:00',
    period: 'morning',
    title: '叩齿三十六次',
    subtitle: '36 次',
    hint: '上下牙轻叩，唾液咽下，固肾生津。',
    sortOrder: 0,
  },
  {
    id: 'practice-shutou-100',
    blockKey: 'block-morning-mao',
    blockTitle: '晨起固齿疏头',
    hourLabel: '卯时',
    hourRange: '5:00-7:00',
    period: 'morning',
    title: '梳头一百次',
    subtitle: '100 次',
    hint: '由额至项，十指指腹梳头，宣通太阳经。',
    sortOrder: 1,
  },
  {
    id: 'practice-warm-water',
    blockKey: 'block-morning-mao',
    blockTitle: '晨起固齿疏头',
    hourLabel: '卯时',
    hourRange: '5:00-7:00',
    period: 'morning',
    title: '空腹饮温开水',
    subtitle: '200ml',
    hint: '大肠经当令，温水润燥利肠，忌冰水。',
    sortOrder: 2,
  },
  {
    id: 'practice-ziwu-nap',
    blockKey: 'block-noon-wu',
    blockTitle: '午间调养',
    hourLabel: '午时',
    hourRange: '11:00-13:00',
    period: 'noon',
    title: '子午觉（小憩 15 分钟）',
    subtitle: '15 分钟',
    hint: '心肾相交，微睡即可，过长反困。',
    sortOrder: 3,
  },
  {
    id: 'practice-neiguan',
    blockKey: 'block-noon-wu',
    blockTitle: '午间调养',
    hourLabel: '午时',
    hourRange: '11:00-13:00',
    period: 'noon',
    title: '按揉内关穴',
    subtitle: '各 2 分钟',
    hint: '腕横纹上 2 寸，两筋之间，宽胸理气。',
    sortOrder: 4,
  },
  {
    id: 'practice-evening-walk',
    blockKey: 'block-evening-you',
    blockTitle: '酉时肾经',
    hourLabel: '酉时',
    hourRange: '17:00-19:00',
    period: 'evening',
    title: '慢走',
    subtitle: '20 分钟',
    hint: '肾经当令，缓行助气，微汗即止。',
    sortOrder: 5,
  },
  {
    id: 'practice-foot-bath',
    blockKey: 'block-evening-you',
    blockTitle: '酉时肾经',
    hourLabel: '酉时',
    hourRange: '17:00-19:00',
    period: 'evening',
    title: '温水泡脚',
    subtitle: '15 分钟',
    hint: '水温 40℃ 左右，泡至微微出汗，助眠养肾。',
    sortOrder: 6,
  },
];

export const PRACTICE_SEASONAL_SPECIALS: PracticeSeasonalSpecial[] = [
  {
    id: 'special-lichun-tea',
    solarTermIndex: 0,
    badge: '立春特供',
    title: '升阳茶：陈皮生姜枣',
    summary: '立春阳气初生，取陈皮 3g、生姜 2 片、红枣 3 枚，沸水焖 10 分钟，上午温饮，助阳气升发而不燥。',
    steps: ['材料洗净，红枣去核', '沸水 300ml 焖 10 分钟', '上午温饮，忌空腹大量'],
    actionLabel: '开始冲泡',
    durationMinutes: 10,
    sortOrder: 0,
  },
  {
    id: 'special-yushui-congee',
    solarTermIndex: 1,
    badge: '雨水特供',
    title: '健脾粥：山药薏米粥',
    summary: '雨水湿困脾土，山药 50g、薏米 30g 同煮粥，早晚温食，健脾利湿。',
    steps: ['薏米浸泡 2 小时', '与山药同煮 40 分钟', '少糖少油，温热食用'],
    actionLabel: '查看步骤',
    durationMinutes: 45,
    sortOrder: 1,
  },
  {
    id: 'special-jingzhe-tea',
    solarTermIndex: 2,
    badge: '惊蛰特供',
    title: '疏肝茶：玫瑰陈皮饮',
    summary: '惊蛰肝气易动，玫瑰花 3g、陈皮 3g 泡水，舒缓胁胀、烦躁。',
    steps: ['玫瑰、陈皮温水轻洗', '沸水冲泡，盖焖 5 分钟', '日 1 杯，经前减量'],
    actionLabel: '开始冲泡',
    durationMinutes: 5,
    sortOrder: 2,
  },
  {
    id: 'special-chunfen-tea',
    solarTermIndex: 3,
    badge: '春分特供',
    title: '柔肝茶：野菊枸杞茶',
    summary: '取野菊 5g、枸杞 3g，温水冲泡。于春分时节缓缓啜饮，以平肝气、润目。',
    steps: ['菊花、枸杞温水冲洗', '80℃ 水冲泡 5 分钟', '小口慢饮，避免烫口'],
    actionLabel: '开始冲泡',
    durationMinutes: 5,
    sortOrder: 3,
  },
  {
    id: 'special-qingming-eye',
    solarTermIndex: 4,
    badge: '清明特供',
    title: '明目操：远近交替望',
    summary: '肝开窍于目，清明花粉多。每 30 分钟远眺 5 分钟，再按揉睛明、太阳各 1 分钟。',
    steps: ['窗外观远 5 分钟', '按揉睛明 1 分钟', '按揉太阳穴 1 分钟'],
    actionLabel: '开始练习',
    durationMinutes: 7,
    sortOrder: 4,
  },
  {
    id: 'special-guyu-foot',
    solarTermIndex: 5,
    badge: '谷雨特供',
    title: '祛湿足浴：艾叶生姜汤',
    summary: '谷雨湿重，艾叶 15g、生姜 3 片煮水泡脚 15 分钟，温经祛湿，睡前为宜。',
    steps: ['艾叶生姜煮水 10 分钟', '兑至 40℃ 左右', '泡足 15 分钟，擦干保暖'],
    actionLabel: '开始泡脚',
    durationMinutes: 25,
    sortOrder: 5,
  },
  {
    id: 'special-lixia-heart',
    solarTermIndex: 6,
    badge: '立夏特供',
    title: '养心小憩：午时静卧',
    summary: '立夏心气当旺，午间静卧 15～20 分钟，避大汗与暴晒，护心阴。',
    steps: ['餐后 30 分钟再小憩', '闭目静卧 15 分钟', '醒后缓起，饮温水'],
    actionLabel: '开始计时',
    durationMinutes: 15,
    sortOrder: 6,
  },
  {
    id: 'special-mangzhong-tea',
    solarTermIndex: 8,
    badge: '芒种特供',
    title: '防暑茶：荷叶山楂饮',
    summary: '芒种忙种易耗气，荷叶 5g、山楂 6g 代茶，清热解暑、开胃消食。',
    steps: ['材料冲洗', '沸水冲泡 8 分钟', '温凉皆可，勿过浓'],
    actionLabel: '开始冲泡',
    durationMinutes: 8,
    sortOrder: 8,
  },
];

export function getPracticeTaskById(id: string): PracticeTaskDef | undefined {
  return PRACTICE_TASKS.find((t) => t.id === id);
}

export function getSeasonalSpecialForTerm(solarTermIndex: number): PracticeSeasonalSpecial | undefined {
  const normalized = ((solarTermIndex % 24) + 24) % 24;
  return PRACTICE_SEASONAL_SPECIALS.find((s) => s.solarTermIndex === normalized);
}

export type PracticeBlock = {
  blockKey: string;
  blockTitle: string;
  hourLabel: string;
  hourRange: string;
  period: PracticePeriod;
  sortOrder: number;
  tasks: PracticeTaskDef[];
};

export function groupPracticeBlocks(tasks: PracticeTaskDef[]): PracticeBlock[] {
  const map = new Map<string, PracticeBlock>();
  for (const task of tasks) {
    let block = map.get(task.blockKey);
    if (!block) {
      block = {
        blockKey: task.blockKey,
        blockTitle: task.blockTitle,
        hourLabel: task.hourLabel,
        hourRange: task.hourRange,
        period: task.period,
        sortOrder: task.sortOrder,
        tasks: [],
      };
      map.set(task.blockKey, block);
    }
    block.tasks.push(task);
  }
  return [...map.values()]
    .map((b) => ({ ...b, tasks: b.tasks.sort((a, c) => a.sortOrder - c.sortOrder) }))
    .sort((a, b) => a.sortOrder - b.sortOrder);
}
