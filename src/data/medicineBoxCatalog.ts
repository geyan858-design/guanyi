export type MedicineCategory = '内服' | '外用' | '急救' | '慢病';

export type MedicineExpiryStatus = 'safe' | 'expiring' | 'expired';

export type MedicineCatalogItem = {
  id: string;
  name: string;
  spec: string;
  tag: string;
  effect: string;
  category: MedicineCategory;
  batchNo?: string;
  expiryLabel?: string;
  expiryStatus: MedicineExpiryStatus;
  description?: string;
  sortOrder: number;
};

export type MedicineSeasonalTip = {
  id: string;
  solarTermIndex: number;
  badge: string;
  title: string;
  summary: string;
  linkPath: string;
  sortOrder: number;
};

export const MEDICINE_CATALOG: MedicineCatalogItem[] = [
  {
    id: 'med-banlangen',
    name: '板蓝根颗粒',
    spec: '10g × 12袋',
    tag: '清热',
    effect: '清热解毒，凉血利咽',
    category: '内服',
    batchNo: '20220315',
    expiryLabel: '已过期',
    expiryStatus: 'expired',
    description: '用于风热感冒、咽喉肿痛。过期请勿服用。',
    sortOrder: 0,
  },
  {
    id: 'med-ganmaoling',
    name: '感冒灵颗粒',
    spec: '9袋 × 2盒',
    tag: '抗病毒',
    effect: '解热镇痛',
    category: '内服',
    expiryStatus: 'safe',
    sortOrder: 1,
  },
  {
    id: 'med-xiaochaihu',
    name: '小柴胡颗粒',
    spec: '10g × 9袋',
    tag: '和解',
    effect: '疏肝和胃',
    category: '内服',
    expiryLabel: '12天后过期',
    expiryStatus: 'expiring',
    description: '适用于寒热往来、胸胁苦满。',
    sortOrder: 2,
  },
  {
    id: 'med-yinqiao',
    name: '银翘解毒片',
    spec: '24片 × 1瓶',
    tag: '辛凉',
    effect: '疏风解表，清热解毒',
    category: '内服',
    expiryStatus: 'safe',
    sortOrder: 3,
  },
  {
    id: 'med-huoxiang',
    name: '藿香正气水',
    spec: '10ml × 10支',
    tag: '祛湿',
    effect: '解表化湿，理气和中',
    category: '内服',
    expiryStatus: 'safe',
    sortOrder: 4,
  },
  {
    id: 'med-yunnan',
    name: '云南白药气雾剂',
    spec: '85g + 30g',
    tag: '止血',
    effect: '活血散瘀，消肿止痛',
    category: '外用',
    expiryStatus: 'safe',
    sortOrder: 5,
  },
  {
    id: 'med-wanhuayou',
    name: '万花油',
    spec: '25ml',
    tag: '活络',
    effect: '清热除风，消肿止痛',
    category: '外用',
    expiryStatus: 'safe',
    sortOrder: 6,
  },
  {
    id: 'med-dianfu',
    name: '碘伏消毒液',
    spec: '100ml',
    tag: '消毒',
    effect: '皮肤黏膜消毒',
    category: '外用',
    expiryStatus: 'safe',
    sortOrder: 7,
  },
  {
    id: 'med-xiaosuan',
    name: '硝酸甘油片',
    spec: '0.5mg × 100片',
    tag: '急救',
    effect: '缓解心绞痛',
    category: '急救',
    description: '舌下含服，避光密封保存。',
    expiryStatus: 'safe',
    sortOrder: 8,
  },
  {
    id: 'med-suhewan',
    name: '速效救心丸',
    spec: '40mg × 50粒',
    tag: '急救',
    effect: '行气活血，祛瘀止痛',
    category: '急救',
    expiryStatus: 'safe',
    sortOrder: 9,
  },
  {
    id: 'med-bandage',
    name: '家庭急救包',
    spec: '纱布+棉签+胶带',
    tag: '常备',
    effect: '清创包扎',
    category: '急救',
    expiryStatus: 'safe',
    sortOrder: 10,
  },
  {
    id: 'med-gouqi',
    name: '枸杞子',
    spec: '500g 散装',
    tag: '补益',
    effect: '滋补肝肾，益精明目',
    category: '慢病',
    expiryStatus: 'safe',
    sortOrder: 11,
  },
  {
    id: 'med-liuwei',
    name: '六味地黄丸',
    spec: '200丸',
    tag: '滋阴',
    effect: '滋阴补肾',
    category: '慢病',
    expiryStatus: 'safe',
    sortOrder: 12,
  },
  {
    id: 'med-huangqi',
    name: '黄芪颗粒',
    spec: '15g × 10袋',
    tag: '补气',
    effect: '补气固表',
    category: '慢病',
    expiryStatus: 'safe',
    sortOrder: 13,
  },
  {
    id: 'med-chuanbei',
    name: '川贝枇杷膏',
    spec: '150ml',
    tag: '润肺',
    effect: '润肺化痰，止咳平喘',
    category: '慢病',
    expiryStatus: 'safe',
    sortOrder: 14,
  },
];

export const MEDICINE_SEASONAL_TIPS: MedicineSeasonalTip[] = [
  {
    id: 'tip-lichun',
    solarTermIndex: 0,
    badge: '立春',
    title: '升发养肝',
    summary: '立春后宜少酸多甘，药箱可备柴胡类和解剂与温和补益品，避免过服大温大燥。',
    linkPath: '/encyclopedia',
    sortOrder: 0,
  },
  {
    id: 'tip-chunfen',
    solarTermIndex: 3,
    badge: '春分',
    title: '春季养肝',
    summary: '春分昼夜均平，优先选择能疏肝理气的草本。菊花、枸杞、薄荷是本月药箱的极佳补充。',
    linkPath: '/encyclopedia',
    sortOrder: 3,
  },
  {
    id: 'tip-mangzhong',
    solarTermIndex: 8,
    badge: '芒种',
    title: '防暑祛湿',
    summary: '芒种湿热渐盛，常备藿香正气、银翘解毒等，注意药品避光防潮与有效期管理。',
    linkPath: '/encyclopedia',
    sortOrder: 8,
  },
  {
    id: 'tip-liqiu',
    solarTermIndex: 12,
    badge: '立秋',
    title: '润燥养肺',
    summary: '秋气当令，可备川贝枇杷膏、百合类润肺品；慢病用药遵医嘱规律服用。',
    linkPath: '/encyclopedia',
    sortOrder: 12,
  },
];

export function getMedicineById(id: string): MedicineCatalogItem | undefined {
  return MEDICINE_CATALOG.find((m) => m.id === id);
}

export function getMedicineAlerts(items: MedicineCatalogItem[] = MEDICINE_CATALOG) {
  return items
    .filter((m) => m.expiryStatus === 'expired' || m.expiryStatus === 'expiring')
    .sort((a, b) => (a.expiryStatus === 'expired' ? -1 : 1) - (b.expiryStatus === 'expired' ? -1 : 1));
}

export function getSeasonalTipForTerm(solarTermIndex: number): MedicineSeasonalTip | undefined {
  const normalized = ((solarTermIndex % 24) + 24) % 24;
  const exact = MEDICINE_SEASONAL_TIPS.find((t) => t.solarTermIndex === normalized);
  if (exact) return exact;
  return MEDICINE_SEASONAL_TIPS.reduce((best, tip) => {
    if (!best) return tip;
    const dBest = Math.abs(best.solarTermIndex - normalized);
    const dTip = Math.abs(tip.solarTermIndex - normalized);
    return dTip < dBest ? tip : best;
  });
}
