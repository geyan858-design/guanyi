export type FeaturedArticle = {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  content: string;
  category: string;
  authorName: string;
  authorTitle: string;
  readMinutes: number;
  coverUrl: string;
  isToday: boolean;
  sortOrder: number;
  publishedAt: string;
};

export const FEATURED_ARTICLES: FeaturedArticle[] = [
  {
    id: 'spring-detox-guide',
    title: '顺应春风：春季排毒全指南',
    subtitle: '肝主疏泄，春宜条达',
    summary: '春属木，主升发。从起居、饮食、导引三方面，系统梳理春季「排毒」的中医思路与可执行方案。',
    category: '医理',
    authorName: '观颐编辑部',
    authorTitle: '节气养生专题',
    readMinutes: 8,
    coverUrl: '/featured/spring-detox.jpeg',
    isToday: true,
    sortOrder: 0,
    publishedAt: '2026-03-18',
    content: `## 为什么春天要谈「排毒」

春气通于肝，肝主疏泄、藏血、调畅情志。经过一个冬季的「藏」，人体阳气随春分后逐渐升发；若冬季过食厚味、少动多思，容易出现肝气郁结、脾胃湿困，表现为：口苦、胁胀、易烦、痤疮增多、大便黏滞、头重如裹。

中医所说的「排毒」，并非现代商业概念里的「洗肠」「断食」，而是**恢复脏腑自洁能力**：让肝能疏泄、脾能运化、肺能宣降、肾能司二便。春季调理的核心，是**助阳气升发而不耗伤阴血**。

## 一、起居：夜卧早起，广步于庭

《黄帝内经·四气调神大论》曰：「春三月，此谓发陈……夜卧早起，广步于庭，被发缓形，以使志生。」

**实操建议：**
- 起床比冬季提前 30–60 分钟，面向东方缓行或拉伸 10 分钟。
- 衣着「春捂」：下厚上薄，护住颈项与腰腹，防倒春寒。
- 23 点前入睡，避免熬夜耗伤肝血；睡前少刷手机，可按揉太冲 2 分钟。

## 二、饮食：省酸增甘，助脾抑木

春季肝气偏旺，易克脾土。饮食宜**清淡、温软、多样**，少油炸与过辣。

**宜食：**
- 芽菜：香椿、豆芽、荠菜、枸杞苗（疏肝醒脾）。
- 甘味：山药、大枣、小米（养脾）。
- 青色：菠菜、西兰花、芹菜（入肝、富含纤维）。
- 茶饮：菊花 3 朵 + 枸杞 10 粒，沸水冲泡，日 1 杯（肝阳上亢、眼干者宜）。

**少食：**
- 过酸（收敛碍升发）、过肥甘（助湿生痰）、生冷冰饮（伤脾阳）。

**一周示例：**
- 早餐：小米山药粥 + 水煮蛋
- 午餐：香椿拌豆腐 + 清炒菠菜 + 米饭
- 晚餐：荠菜馄饨或素汤，七分饱

## 三、导引：舒展筋骨，助气行血

**推荐动作（每日 10 分钟）：**
1. **托天式**：双手交叉上托，吸气伸展，呼气放松，重复 8 次。
2. **侧拉胁肋**：两脚开立，左手上举向右侧弯，左右各 6 次，舒展肝胆经。
3. **敲胆经**：沿大腿外侧，自髋至膝轻敲，每侧 50 下。

八段锦中的「调理脾胃须单举」「攒拳怒目增气力」亦适合春季，动作和缓即可。

## 四、情志：戒怒戒郁，使志生

肝在志为怒，春气易动。遇事宜「缓三分」：先深呼吸，再回应。可常到户外接触绿色，或习字、听琴，移情易性。

## 五、何时需要就医

若出现持续黄疸、右上腹剧痛、高热、便血、体重骤降，或抑郁焦虑影响生活，**请及时到正规医疗机构就诊**。本文供日常养生参考，不替代诊断与治疗。

---

*顺应天时，调畅身心，便是最好的「春季排毒」。*`,
  },
  {
    id: 'lichun-yangqi',
    title: '立春启蛰：避风寒，保阳气',
    subtitle: '一年之计在于春',
    summary: '立春为岁首，阳气初生而未盛。此时养生重在护阳、防风寒、适度升发。',
    category: '节气',
    authorName: '观颐编辑部',
    authorTitle: '节气养生专题',
    readMinutes: 5,
    coverUrl: '/featured/archive/lichun.jpeg',
    isToday: false,
    sortOrder: 1,
    publishedAt: '2026-02-04',
    content: `立春之后，天地渐温而风仍带寒。人体腠理始开，外邪易入。

**要点：** ① 增衣减衣循序渐进，勿骤减冬装；② 饮食由冬之温补转向平补，可食葱、蒜、韭菜以助升发；③ 晨起梳头百下，宣通太阳经；④ 情志宜舒展，忌抑郁。

**小方：** 生姜 3 片、红枣 5 枚，沸水焖 10 分钟，上午饮，温中助阳。`,
  },
  {
    id: 'yushui-spleen',
    title: '雨水时节：健脾祛湿正当时',
    subtitle: '地气渐暖，湿困脾土',
    summary: '雨水增多，湿邪易困脾。调护重点在健脾利湿、顾护下焦。',
    category: '节气',
    authorName: '观颐编辑部',
    authorTitle: '节气养生专题',
    readMinutes: 5,
    coverUrl: '/featured/archive/yushui.jpeg',
    isToday: false,
    sortOrder: 2,
    publishedAt: '2026-02-18',
    content: `雨水节气，冰雪融化、降水增多，外湿引动内湿，常见困重、食少、便溏。

**饮食：** 薏米、赤小豆、山药、白扁豆煮粥；少生冷、少甜腻。

**起居：** 居室通风除湿，被褥勤晒；适当户外活动，微汗即可。

**穴位：** 按揉足三里、阴陵泉，各 2 分钟，日 1–2 次。`,
  },
  {
    id: 'jingzhe-liver',
    title: '惊蛰春雷：情志调畅与疏肝',
    subtitle: '万物惊起，气机动荡',
    summary: '惊蛰后生机勃发，肝气易动。宜疏肝解郁，防过敏与情绪波动。',
    category: '医理',
    authorName: '观颐编辑部',
    authorTitle: '节气养生专题',
    readMinutes: 6,
    coverUrl: '/featured/archive/jingzhe.jpeg',
    isToday: false,
    sortOrder: 3,
    publishedAt: '2026-03-05',
    content: `春雷乍动，蛰虫苏醒，人体也随阳气升发而气血活跃。肝主疏泄，此季易见胁胀、烦躁、失眠、过敏。

**建议：** 夜卧不晚于 23 点；少饮酒与辛辣；可饮玫瑰花 3 克、陈皮 3 克泡水。

**导引：** 扩胸、伸懒腰、户外快走 30 分钟，助气机条达。

**过敏人群：** 减少花粉密集时段外出，回家清洗面部与鼻腔。`,
  },
  {
    id: 'chunfen-balance',
    title: '春分平衡：阴阳饮食一半一半',
    subtitle: '昼夜均分，平调为上',
    summary: '春分阴阳相半，饮食与作息宜寒热均衡，勿偏嗜。',
    category: '食疗',
    authorName: '观颐编辑部',
    authorTitle: '节气养生专题',
    readMinutes: 5,
    coverUrl: '/featured/archive/chunfen.jpeg',
    isToday: false,
    sortOrder: 4,
    publishedAt: '2026-03-20',
    content: `春分，昼夜等长，养生宜「平」。既不宜过食温补，也不宜过用寒凉。

**餐桌原则：** 一半绿叶蔬菜，一半优质蛋白与主食；汤品清润，如百合莲子汤。

**作息：** 中午小憩 15 分钟，避免久睡伤气。

**误区：** 盲目「春捂」至出汗，或突然大量吃冰，皆损阳气。`,
  },
  {
    id: 'qingming-outdoor',
    title: '清明踏青：动则生阳，目养疏肝',
    subtitle: '天清地明，气清景明',
    summary: '清明适宜轻运动与护眼，配合时令野菜，清补而不伤正。',
    category: '起居',
    authorName: '观颐编辑部',
    authorTitle: '节气养生专题',
    readMinutes: 5,
    coverUrl: '/featured/archive/qingming.jpeg',
    isToday: false,
    sortOrder: 5,
    publishedAt: '2026-04-04',
    content: `清明气清，适合踏青、放风筝、缓步山径，使气血流通。

**护眼：** 肝开窍于目，久屏者可远眺 5 分钟，按揉睛明、太阳各 1 分钟。

**食俗：** 江南食青团，北方食荠菜；野菜多性偏凉，脾胃虚寒者宜熟食、适量。

**注意：** 花粉过敏者戴口罩；运动后勿当风久站。`,
  },
];

export function getTodayFeatured(): FeaturedArticle {
  return FEATURED_ARTICLES.find((a) => a.isToday) ?? FEATURED_ARTICLES[0];
}

export function getArchivedFeatured(): FeaturedArticle[] {
  return FEATURED_ARTICLES.filter((a) => !a.isToday).sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getFeaturedById(id: string): FeaturedArticle | undefined {
  return FEATURED_ARTICLES.find((a) => a.id === id);
}
