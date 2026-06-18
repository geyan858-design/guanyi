export type RecipeCatalogItem = {
  id: string;
  slug: string;
  name: string;
  tag: string;
  tags: string[];
  img: string;
  summary: string;
  description: string;
  ingredients: string[];
  steps: string[];
  durationMinutes: number;
  servings: string;
  nature: string;
  sortOrder: number;
};

export const RECIPES_CATALOG: RecipeCatalogItem[] = [
  {
    id: 'recipe-gouqi-zhou',
    slug: 'recipe-gouqi-zhou',
    name: '枸杞菊花养肝粥',
    tag: '本周主推',
    tags: ['补气', '养肝'],
    img: '/recipes/gouqi-zhou.jpeg',
    summary: '春季养肝之佳品，枸杞滋补肝肾，菊花清肝明目。',
    description:
      '枸杞菊花养肝粥源于民间春令食养方，合「枸杞补肝肾、菊花清头目」之意。适用于春季眼干、头晕、易烦、睡眠浅者。性偏平，一般体质均可少量频服，脾胃虚寒者菊花宜减。',
    ingredients: ['枸杞子 15g', '菊花 6g（杭白菊）', '粳米 80g', '冰糖适量（可选）'],
    steps: [
      '粳米淘洗，浸泡 30 分钟。',
      '菊花温水轻洗，纱布包好（或最后滤去）。',
      '粳米加水 800ml，大火沸后改文火煮 30 分钟。',
      '加入枸杞，续煮 5 分钟；若用冰糖，最后溶化即可。',
      '温热食用，早晚皆可，每周 3–4 次。',
    ],
    durationMinutes: 40,
    servings: '2 人份',
    nature: '性平',
    sortOrder: 0,
  },
  {
    id: 'recipe-chun-doufu',
    slug: 'recipe-chun-doufu',
    name: '香椿拌豆腐',
    tag: '时令',
    tags: ['素食', '养肝'],
    img: '/recipes/chun-doufu.jpeg',
    summary: '香椿升发阳气，豆腐益气和中，立春至谷雨间最宜。',
    description:
      '香椿被称为「树上蔬菜」，性温味苦，能醒脾开胃、疏肝理气。与豆腐相配，蛋白质与植物芳香兼得，是春季餐桌上的经典素食。注意香椿需沸水焯烫 1 分钟，减少亚硝酸盐。',
    ingredients: ['嫩香椿 100g', '北豆腐 300g', '食盐少许', '香油 1 茶匙', '芝麻 Optional'],
    steps: [
      '香椿择洗，沸水焯 1 分钟，过凉，切细。',
      '豆腐切小块，沸水轻焯去豆腥，沥干。',
      '香椿与豆腐拌匀，加盐、香油即可。',
      '可撒熟芝麻增香。现拌现食为佳。',
    ],
    durationMinutes: 15,
    servings: '2–3 人份',
    nature: '性温',
    sortOrder: 1,
  },
  {
    id: 'recipe-shanyao-hongzao',
    slug: 'recipe-shanyao-hongzao',
    name: '山药红枣汤',
    tag: '健脾',
    tags: ['补气', '素食'],
    img: '/recipes/shanyao-hongzao.jpeg',
    summary: '山药健脾益肾，红枣补中益气，适合春困乏力、食少便溏。',
    description:
      '本汤平和，偏补脾肺。春季湿困脾土者，可酌加薏米 20g 同煮，增强利湿之功。糖尿病患者红枣不宜过多。',
    ingredients: ['铁棍山药 200g', '红枣 8 枚', '枸杞 10g', '清水 1.2L'],
    steps: [
      '山药去皮切滚刀（戴手套防痒），红枣去核。',
      '所有材料入砂锅，大火煮沸。',
      '转小火炖 40 分钟，至山药绵软。',
      '温热空腹或餐前饮汤食料。',
    ],
    durationMinutes: 50,
    servings: '2 人份',
    nature: '性平',
    sortOrder: 2,
  },
  {
    id: 'recipe-qingxin-sushi',
    slug: 'recipe-qingxin-sushi',
    name: '清心素食羹',
    tag: '素食',
    tags: ['素食', '安神'],
    img: '/recipes/qingxin-sushi.jpeg',
    summary: '百合、莲子、茯苓同煮，清心安神，适合春季夜难眠、心烦。',
    description:
      '全素方，性偏平偏凉。心脾两虚者宜久煮；便溏者茯苓可减，加生姜 2 片中和。',
    ingredients: ['鲜百合 2 个', '莲子 30g', '茯苓 15g', '冰糖或盐少许'],
    steps: ['莲子、茯苓提前浸泡 2 小时。', '莲子先煮 30 分钟。', '加百合续煮 15 分钟。', '调味，睡前 1 小时温服小碗。'],
    durationMinutes: 55,
    servings: '2 人份',
    nature: '性平',
    sortOrder: 3,
  },
  {
    id: 'recipe-wutang-oat',
    slug: 'recipe-wutang-oat',
    name: '无糖燕麦茯苓饼',
    tag: '无糖',
    tags: ['无糖', '健脾'],
    img: '/recipes/wutang-oat.jpeg',
    summary: '以燕麦、茯苓粉代精制糖点，适合控糖人群作早餐。',
    description:
      '不含添加蔗糖，甜味来自少量红枣泥。血糖波动大者仍需控制总碳水，配合蛋白质食用。',
    ingredients: ['即食燕麦 100g', '茯苓粉 30g', '红枣泥 40g', '温水适量', '黑芝麻少许'],
    steps: ['红枣蒸软捣泥。', '燕麦、茯苓粉混合，加温水调团。', '掺入红枣泥，压成薄饼。', '平底锅少油，小火两面煎黄即可。'],
    durationMinutes: 25,
    servings: '4 块',
    nature: '性平',
    sortOrder: 4,
  },
  {
    id: 'recipe-huangqi-chicken',
    slug: 'recipe-huangqi-chicken',
    name: '黄芪党参炖鸡',
    tag: '补气',
    tags: ['补气'],
    img: '/recipes/huangqi-chicken.jpeg',
    summary: '黄芪、党参补气升阳，春末夏初气虚乏力者可偶食。',
    description:
      '偏温补，感冒发热、实热证、高血压急性期不宜。孕妇及儿童需医师指导。',
    ingredients: ['黄芪 20g', '党参 15g', '母鸡半只', '生姜 3 片', '大枣 5 枚'],
    steps: ['鸡块焯水洗净。', '与诸药同入炖盅，加开水。', '隔水炖 2 小时。', '少盐调味，每周不超过 1 次。'],
    durationMinutes: 130,
    servings: '3–4 人份',
    nature: '性温',
    sortOrder: 5,
  },
  {
    id: 'recipe-rose-yiner',
    slug: 'recipe-rose-yiner',
    name: '玫瑰银耳羹',
    tag: '养颜',
    tags: ['养颜', '素食'],
    img: '/recipes/rose-yiner.jpeg',
    summary: '玫瑰疏肝，银耳滋阴，共奏养颜润肤之效。',
    description:
      '适合春季皮肤干燥、情绪郁结者。便溏者银耳宜少，玫瑰不宜过量。',
    ingredients: ['干银耳 1 朵', '玫瑰花 5g', '冰糖 适量', '枸杞 10g'],
    steps: ['银耳泡发撕小朵，久炖至糯。', '加入玫瑰、枸杞，再煮 5 分钟。', '冰糖调味，温凉皆可。'],
    durationMinutes: 60,
    servings: '2 人份',
    nature: '性平',
    sortOrder: 6,
  },
  {
    id: 'recipe-suanzaoren-zhou',
    slug: 'recipe-suanzaoren-zhou',
    name: '酸枣仁百合粥',
    tag: '安神',
    tags: ['安神', '素食'],
    img: '/recipes/suanzaoren-zhou.jpeg',
    summary: '酸枣仁、百合养心安神，配合粳米，适合春夜难眠。',
    description:
      '酸枣仁需捣碎先煎 20 分钟。长期失眠应排查原因，必要时就医。',
    ingredients: ['酸枣仁 15g', '鲜百合 1 个', '粳米 60g'],
    steps: ['酸枣仁捣碎，纱布包，先煎 20 分钟。', '取出药包，下粳米、百合。', '煮粥至稠，晚食温服。'],
    durationMinutes: 45,
    servings: '1–2 人份',
    nature: '性平',
    sortOrder: 7,
  },
];

export function getRecipeBySlug(slug: string): RecipeCatalogItem | undefined {
  return RECIPES_CATALOG.find((r) => r.slug === slug || r.id === slug);
}

/** 本地 public/recipes 优先，避免 Supabase 旧外链覆盖导致图片闪退 */
export function resolveRecipeImageUrl(slug: string, remote?: unknown): string {
  const local = getRecipeBySlug(slug);
  const remoteStr = typeof remote === 'string' ? remote.trim() : '';
  if (remoteStr.startsWith('/recipes/') || remoteStr.startsWith('/featured/')) {
    return remoteStr;
  }
  if (local?.img) return local.img;
  if (remoteStr.startsWith('http')) return remoteStr;
  return local?.img ?? '/recipes/gouqi-zhou.jpeg';
}
