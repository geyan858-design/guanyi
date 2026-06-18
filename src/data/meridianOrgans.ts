export type OrganPosition = { x: number; y: number };

export type MeridianOrgan = {
  id: string;
  name: string;
  meridian: string;
  /** 循行 */
  pathway: string;
  /** 表里配对 / 功能 / 核心特点 */
  pairing: string;
  /** 第二段标题，默认「表里配对」 */
  pairingLabel?: string;
  /** 常见调理 */
  commonCare: string;
  defaultPosition: OrganPosition;
  sphereClass: string;
  /** 弹窗内展示的经络图，不用于圆球 */
  imageUrl?: string;
};

export const MERIDIAN_ORGANS: MeridianOrgan[] = [
  {
    id: 'lung',
    name: '肺',
    meridian: '手太阴肺经',
    pathway:
      '起于中焦，向下联络大肠，回绕胃口，上贯膈属肺，从胸出至手臂内侧前缘，下行至拇指桡侧端。',
    pairing: '大肠（手阳明大肠经），肺主气司呼吸、通调水道、朝百脉。',
    commonCare: '咳嗽、气喘、鼻塞、易感冒、皮肤干痒。',
    defaultPosition: { x: 38, y: 22 },
    sphereClass: 'bg-sky-400/90 shadow-sky-500/30',
  },
  {
    id: 'large-intestine',
    name: '大肠',
    meridian: '手阳明大肠经',
    pathway: '起于食指，沿手臂外侧前缘上行至鼻翼旁。',
    pairing: '肺，主传导糟粕、排便，主皮肤毛孔。',
    commonCare: '便秘、腹泻、痤疮、咽喉肿痛。',
    defaultPosition: { x: 72, y: 28 },
    sphereClass: 'bg-emerald-400/90 shadow-emerald-500/30',
  },
  {
    id: 'stomach',
    name: '胃',
    meridian: '足阳明胃经',
    pathway: '起于鼻翼，过胸腹、大腿前侧，下行至足二趾。',
    pairing: '脾，人体气血生化之源，主消化、肌肉。',
    commonCare: '胃痛、胃胀、食欲不振、面部暗沉、下肢乏力。',
    defaultPosition: { x: 50, y: 38 },
    sphereClass: 'bg-amber-400/90 shadow-amber-500/30',
  },
  {
    id: 'spleen',
    name: '脾',
    meridian: '足太阴脾经',
    pathway: '起于足大趾，沿小腿内侧上行入腹，属脾络胃，上至心中。',
    pairing: '胃，主运化水湿、统摄血液。',
    commonCare: '腹胀、水肿、乏力、大便溏稀、湿气重。',
    defaultPosition: { x: 42, y: 48 },
    sphereClass: 'bg-yellow-500/90 shadow-yellow-600/30',
  },
  {
    id: 'heart',
    name: '心',
    meridian: '手少阴心经',
    pathway: '起于心中，出属心系，沿手臂内侧后缘至小指末端。',
    pairing: '小肠（手太阳小肠经），心主血脉、神志；小肠主吸收分清泌浊。',
    commonCare: '心慌、失眠、胸闷、口舌生疮。',
    defaultPosition: { x: 48, y: 32 },
    sphereClass: 'bg-rose-400/90 shadow-rose-500/30',
  },
  {
    id: 'small-intestine',
    name: '小肠',
    meridian: '手太阳小肠经',
    pathway: '起于小指外侧，沿手臂外侧后缘上行至肩胛、耳前。',
    pairing: '心，主营养吸收，连通心与小腹。',
    commonCare: '肩背僵硬、耳鸣、小腹坠涨、心烦上火。',
    defaultPosition: { x: 58, y: 42 },
    sphereClass: 'bg-orange-400/90 shadow-orange-500/30',
  },
  {
    id: 'bladder',
    name: '膀胱',
    meridian: '足太阳膀胱经',
    pathway: '人体最长经络，起于内眼角，沿后背脊柱两侧下行至足小趾。',
    pairing: '后背分布全部脏腑背俞穴，是排毒、调理五脏的关键经络。',
    pairingLabel: '核心特点',
    commonCare: '腰背疼痛、感冒畏寒、五脏虚损、下肢水肿。',
    defaultPosition: { x: 50, y: 55 },
    sphereClass: 'bg-blue-400/90 shadow-blue-500/30',
  },
  {
    id: 'kidney',
    name: '肾',
    meridian: '足少阴肾经',
    pathway: '起于足心涌泉，沿小腿内侧后缘上行，贯脊属肾络膀胱，上达咽喉。',
    pairing: '膀胱，主藏精、生殖、骨骼、水液代谢。',
    commonCare: '腰酸、尿频、怕冷、脱发、耳鸣、精力不足。',
    defaultPosition: { x: 46, y: 78 },
    sphereClass: 'bg-indigo-500/90 shadow-indigo-600/30',
  },
  {
    id: 'pericardium',
    name: '心包',
    meridian: '手厥阴心包经',
    pathway: '起于胸中，属心包络，沿手臂内侧中线至中指。',
    pairing: '三焦（手少阳三焦经），心包代心受邪，主情绪、胸胁气血。',
    commonCare: '烦躁、胸痛、手臂麻木、失眠焦虑。',
    defaultPosition: { x: 54, y: 34 },
    sphereClass: 'bg-pink-400/90 shadow-pink-500/30',
  },
  {
    id: 'sanjiao',
    name: '三焦',
    meridian: '手少阳三焦经',
    pathway: '起于无名指，沿手臂外侧中线上行至头面、耳周。',
    pairing: '统领全身水液、气机，分上中下三焦（上焦心肺、中焦脾胃、下焦肝肾）。',
    pairingLabel: '功能',
    commonCare: '水肿、肩颈酸痛、耳鸣、代谢不畅。',
    defaultPosition: { x: 62, y: 26 },
    sphereClass: 'bg-violet-400/90 shadow-violet-500/30',
  },
  {
    id: 'gallbladder',
    name: '胆',
    meridian: '足少阳胆经',
    pathway: '起于外眼角，绕耳、侧头、胁肋，沿大腿外侧下行至足四趾。',
    pairing: '肝，主决断、储藏胆汁，疏通全身气机。',
    commonCare: '偏头痛、口苦、胁痛、易怒、大腿外侧酸痛。',
    defaultPosition: { x: 66, y: 36 },
    sphereClass: 'bg-lime-500/90 shadow-lime-600/30',
  },
  {
    id: 'liver',
    name: '肝',
    meridian: '足厥阴肝经',
    pathway: '起于足大趾，沿小腿内侧上行，环绕阴部、胁肋，入肝络胆。',
    pairing: '胆，主疏泄情绪、藏血，调节全身气机。',
    commonCare: '易怒、痛经、眼干、胁肋胀痛、乳腺胀痛。',
    defaultPosition: { x: 56, y: 52 },
    sphereClass: 'bg-green-500/90 shadow-green-600/30',
  },
];

export const MERIDIAN_ORGAN_MAP = Object.fromEntries(
  MERIDIAN_ORGANS.map((o) => [o.id, o])
) as Record<string, MeridianOrgan>;

export function defaultOrganPositions(): Record<string, OrganPosition> {
  return Object.fromEntries(
    MERIDIAN_ORGANS.map((o) => [o.id, { ...o.defaultPosition }])
  );
}

export function pairingLabelFor(organ: MeridianOrgan): string {
  return organ.pairingLabel ?? '表里配对';
}
