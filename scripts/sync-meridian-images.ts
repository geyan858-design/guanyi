/**
 * 3D 经络图片一键同步
 *
 * 1. 在 assets/meridian/images.manifest.txt 填入「器官名|本地图片路径」（见文件内说明）
 * 2. npm run meridian-images
 * 3. 将 supabase/generated/meridian_organs.sql 整段复制到 Supabase SQL Editor 执行
 *
 * 图片会复制到 public/meridian/，APP 与数据库 image_url 自动填好。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const MANIFEST = path.join(ROOT, 'assets', 'meridian', 'images.manifest.txt');
const PUBLIC_DIR = path.join(ROOT, 'public', 'meridian');
const OUT_DIR = path.join(ROOT, 'supabase', 'generated');
const OUT_SQL = path.join(OUT_DIR, 'meridian_organs.sql');
const OUT_IMAGES_TS = path.join(ROOT, 'src', 'data', 'meridianOrganImages.generated.ts');

const IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);

/** 与 meridianOrgans.ts 保持一致，脚本据此生成完整 SQL */
const ORGAN_CATALOG = [
  {
    id: 'lung',
    name: '肺',
    meridian: '手太阴肺经',
    bodyPart: '胸廓上部 · 肩臂内侧',
    peakTime: '寅时 03:00–05:00',
    element: '金',
    description: '主气司呼吸，通调水道，朝百脉。春季易犯咳喘，宜深呼吸与轻扩胸。',
    acupoint: '太渊（LU9）',
    acupointEffect: '宣肺止咳，通脉活络',
    massage: '拇指按揉太渊 2–3 分钟，配合深慢呼吸',
    defaultPosition: { x: 38, y: 22 },
    sphereClass: 'bg-sky-400/90 shadow-sky-500/30',
    sortOrder: 1,
  },
  {
    id: 'large-intestine',
    name: '大肠',
    meridian: '手阳明大肠经',
    bodyPart: '食指桡侧 · 前臂外侧 · 面颊',
    peakTime: '卯时 05:00–07:00',
    element: '金',
    description: '传化糟粕，与肺相表里。晨起宜饮温水，助肠道蠕动。',
    acupoint: '合谷（LI4）',
    acupointEffect: '疏风解表，通腑调气',
    massage: '拇指按压合谷，酸胀为度，左右各 1–2 分钟',
    defaultPosition: { x: 72, y: 28 },
    sphereClass: 'bg-emerald-400/90 shadow-emerald-500/30',
    sortOrder: 2,
  },
  {
    id: 'stomach',
    name: '胃',
    meridian: '足阳明胃经',
    bodyPart: '面部 · 胸腹前正侧 · 下肢前侧',
    peakTime: '辰时 07:00–09:00',
    element: '土',
    description: '受纳腐熟水谷，为多气多血之经。早餐宜温软，忌过饱生冷。',
    acupoint: '足三里（ST36）',
    acupointEffect: '健脾和胃，扶正培元',
    massage: '顺时针揉腹后点按足三里，每侧 3 分钟',
    defaultPosition: { x: 50, y: 38 },
    sphereClass: 'bg-amber-400/90 shadow-amber-500/30',
    sortOrder: 3,
  },
  {
    id: 'spleen',
    name: '脾',
    meridian: '足太阴脾经',
    bodyPart: '足大趾内侧 · 小腿内侧 · 胸腹',
    peakTime: '巳时 09:00–11:00',
    element: '土',
    description: '主运化、统血、升清。湿困则困重，宜健脾祛湿、少思过虑。',
    acupoint: '三阴交（SP6）',
    acupointEffect: '健脾化湿，调血安神',
    massage: '拇指按揉三阴交，由内向外推脾经',
    defaultPosition: { x: 42, y: 48 },
    sphereClass: 'bg-yellow-500/90 shadow-yellow-600/30',
    sortOrder: 4,
  },
  {
    id: 'heart',
    name: '心',
    meridian: '手少阴心经',
    bodyPart: '腋窝 · 前臂掌侧 · 掌心',
    peakTime: '午时 11:00–13:00',
    element: '火',
    description: '主血脉、藏神。午间宜小憩，避免剧烈扰动与过喜过怒。',
    acupoint: '神门（HT7）',
    acupointEffect: '宁心安神，清心除烦',
    massage: '午睡前轻按神门，配合 4-7-8 呼吸',
    defaultPosition: { x: 48, y: 32 },
    sphereClass: 'bg-rose-400/90 shadow-rose-500/30',
    sortOrder: 5,
  },
  {
    id: 'small-intestine',
    name: '小肠',
    meridian: '手太阳小肠经',
    bodyPart: '小指尺侧 · 肩背 · 面颊耳前',
    peakTime: '未时 13:00–15:00',
    element: '火',
    description: '受盛化物，泌别清浊。午后宜轻活动，助消化吸收。',
    acupoint: '后溪（SI3）',
    acupointEffect: '清心安神，舒筋活络',
    massage: '滚压后溪穴，并舒展肩背',
    defaultPosition: { x: 58, y: 42 },
    sphereClass: 'bg-orange-400/90 shadow-orange-500/30',
    sortOrder: 6,
  },
  {
    id: 'bladder',
    name: '膀胱',
    meridian: '足太阳膀胱经',
    bodyPart: '目内眦 · 背腰 · 腿后 · 小趾外侧',
    peakTime: '申时 15:00–17:00',
    element: '水',
    description: '主贮尿，行于背项。久坐伤腰，宜伸背按委中、承山。',
    acupoint: '委中（BL40）',
    acupointEffect: '舒筋通络，腰背委中求',
    massage: '点按委中或沿膀胱经拍打背腰',
    defaultPosition: { x: 50, y: 55 },
    sphereClass: 'bg-blue-400/90 shadow-blue-500/30',
    sortOrder: 7,
  },
  {
    id: 'kidney',
    name: '肾',
    meridian: '足少阴肾经',
    bodyPart: '足底 · 内踝 · 胸腹 · 腰脊',
    peakTime: '酉时 17:00–19:00',
    element: '水',
    description: '藏精主骨生髓，为先天之本。傍晚宜温养，早卧少耗精。',
    acupoint: '涌泉（KI1）',
    acupointEffect: '引火归元，滋肾固本',
    massage: '睡前搓热涌泉，或温灸 5–10 分钟',
    defaultPosition: { x: 46, y: 78 },
    sphereClass: 'bg-indigo-500/90 shadow-indigo-600/30',
    sortOrder: 8,
  },
  {
    id: 'pericardium',
    name: '心包',
    meridian: '手厥阴心包经',
    bodyPart: '胸胁 · 前臂中线 · 掌心',
    peakTime: '戌时 19:00–21:00',
    element: '火',
    description: '代心受邪，护心主静。晚间宜收神，少刷屏幕多静养。',
    acupoint: '内关（PC6）',
    acupointEffect: '宽胸理气，宁心止呕',
    massage: '双拇指交替按压内关 3 分钟',
    defaultPosition: { x: 54, y: 34 },
    sphereClass: 'bg-pink-400/90 shadow-pink-500/30',
    sortOrder: 9,
  },
  {
    id: 'sanjiao',
    name: '三焦',
    meridian: '手少阳三焦经',
    bodyPart: '无名指 · 肩项 · 耳侧 · 面颊',
    peakTime: '亥时 21:00–23:00',
    element: '火',
    description: '总司气化，通调水道。亥时宜入睡，助三焦自调。',
    acupoint: '外关（TE5）',
    acupointEffect: '疏表清热，通利三焦',
    massage: '按揉外关，配合热水泡脚',
    defaultPosition: { x: 62, y: 26 },
    sphereClass: 'bg-violet-400/90 shadow-violet-500/30',
    sortOrder: 10,
  },
  {
    id: 'gallbladder',
    name: '胆',
    meridian: '足少阳胆经',
    bodyPart: '目外眦 · 胁肋 · 腿外侧',
    peakTime: '子时 23:00–01:00',
    element: '木',
    description: '主决断，与肝相表里。子时宜深睡，疏泄不畅易胁痛。',
    acupoint: '风池（GB20）',
    acupointEffect: '疏风清热，清利头目',
    massage: '双手拇指揉风池，沿胆经轻叩胁肋',
    defaultPosition: { x: 66, y: 36 },
    sphereClass: 'bg-lime-500/90 shadow-lime-600/30',
    sortOrder: 11,
  },
  {
    id: 'liver',
    name: '肝',
    meridian: '足厥阴肝经',
    bodyPart: '足大趾 · 内踝前 · 胁肋 · 目',
    peakTime: '丑时 01:00–03:00',
    element: '木',
    description: '主疏泄、藏血、开窍于目。春养肝，忌郁怒，宜舒展与早睡。',
    acupoint: '太冲（LR3）',
    acupointEffect: '疏肝理气，平肝潜阳',
    massage: '由太冲向行间推揉，力度和缓',
    defaultPosition: { x: 56, y: 52 },
    sphereClass: 'bg-green-500/90 shadow-green-600/30',
    sortOrder: 12,
  },
] as const;

const NAME_TO_ID = Object.fromEntries(ORGAN_CATALOG.flatMap((o) => [[o.name, o.id], [o.id, o.id]]));

function sqlEscape(s: string) {
  return s.replace(/'/g, "''");
}

function parseManifest(content: string): Map<string, string> {
  const map = new Map<string, string>();
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const pipe = trimmed.indexOf('|');
    if (pipe <= 0) continue;
    const key = trimmed.slice(0, pipe).trim();
    const filePath = trimmed.slice(pipe + 1).trim().replace(/^["']|["']$/g, '');
    if (key && filePath) map.set(key, filePath);
  }
  return map;
}

function resolveOrganId(key: string): string | null {
  if (key === 'body' || key === 'body1' || key === 'body2') return key;
  return NAME_TO_ID[key] ?? NAME_TO_ID[key.toLowerCase()] ?? null;
}

function copyImage(sourcePath: string, destBaseName: string): string {
  const abs = path.isAbsolute(sourcePath) ? sourcePath : path.resolve(ROOT, sourcePath);
  if (!fs.existsSync(abs)) {
    throw new Error(`找不到图片: ${abs}`);
  }
  const ext = path.extname(abs).toLowerCase();
  if (!IMAGE_EXT.has(ext)) {
    throw new Error(`不支持的格式 ${ext}: ${abs}`);
  }
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  const destName = `${destBaseName}${ext}`;
  const dest = path.join(PUBLIC_DIR, destName);
  fs.copyFileSync(abs, dest);
  return `/meridian/${destName}`;
}

function buildSql(rows: typeof ORGAN_CATALOG, imageUrls: Record<string, string | undefined>) {
  const lines = [
    '-- 自动生成：3D 经络完整数据（含 image_url）',
    `-- 生成时间: ${new Date().toISOString()}`,
    '-- 请先执行迁移 supabase/migrations/20260617130000_meridian_organs.sql',
    '-- 再整段复制到 Supabase SQL Editor 执行',
    '',
    'insert into public.meridian_organs (',
    '  id, name, meridian, body_part, peak_time, element, description,',
    '  acupoint, acupoint_effect, massage, image_url,',
    '  default_pos_x, default_pos_y, sphere_class, sort_order',
    ') values',
  ];

  const valueLines = rows.map((o, i) => {
    const url = imageUrls[o.id] ? `'${sqlEscape(imageUrls[o.id]!)}'` : 'null';
    const comma = i < rows.length - 1 ? ',' : '';
    return `  ('${sqlEscape(o.id)}', '${sqlEscape(o.name)}', '${sqlEscape(o.meridian)}', '${sqlEscape(o.bodyPart)}', '${sqlEscape(o.peakTime)}', '${sqlEscape(o.element)}', '${sqlEscape(o.description)}', '${sqlEscape(o.acupoint)}', '${sqlEscape(o.acupointEffect)}', '${sqlEscape(o.massage)}', ${url}, ${o.defaultPosition.x}, ${o.defaultPosition.y}, '${sqlEscape(o.sphereClass)}', ${o.sortOrder})${comma}`;
  });

  lines.push(...valueLines);
  lines.push(
    'on conflict (id) do update set',
    '  name = excluded.name,',
    '  meridian = excluded.meridian,',
    '  body_part = excluded.body_part,',
    '  peak_time = excluded.peak_time,',
    '  element = excluded.element,',
    '  description = excluded.description,',
    '  acupoint = excluded.acupoint,',
    '  acupoint_effect = excluded.acupoint_effect,',
    '  massage = excluded.massage,',
    '  image_url = excluded.image_url,',
    '  default_pos_x = excluded.default_pos_x,',
    '  default_pos_y = excluded.default_pos_y,',
    '  sphere_class = excluded.sphere_class,',
    '  sort_order = excluded.sort_order;',
    '',
    'select id, name, image_url from public.meridian_organs order by sort_order;'
  );
  return lines.join('\n');
}

function buildImagesTs(organUrls: Record<string, string>, bodyUrls: string[]) {
  const organEntries = Object.entries(organUrls)
    .map(([k, v]) => `  '${k}': '${v}',`)
    .join('\n');
  const bodyArray = bodyUrls.map((u) => `'${u}'`).join(', ');
  return `/** 自动生成，请勿手改。运行 npm run meridian-images 更新 */
export const MERIDIAN_BODY_IMAGE_URLS: string[] = [${bodyArray}];

/** 兼容：第一张全身图 */
export const MERIDIAN_BODY_IMAGE_URL: string | null = ${bodyUrls[0] ? `'${bodyUrls[0]}'` : 'null'};

export const MERIDIAN_ORGAN_IMAGE_URLS: Record<string, string> = {
${organEntries}
};
`;
}

function main() {
  if (!fs.existsSync(MANIFEST)) {
    console.error(`请先编辑清单文件: ${MANIFEST}`);
    process.exit(1);
  }

  const manifest = parseManifest(fs.readFileSync(MANIFEST, 'utf8'));
  if (manifest.size === 0) {
    console.error('清单为空。请在 images.manifest.txt 中按「器官名|本地路径」填写。');
    process.exit(1);
  }

  const organImageUrls: Record<string, string> = {};
  const bodyUrls: string[] = [];
  const bodyOrder = ['body', 'body1', 'body2'];

  for (const [key, filePath] of manifest) {
    const id = resolveOrganId(key);
    if (!id) {
      console.warn(`跳过未知键「${key}」，可用器官名或 id，或 body/body1/body2`);
      continue;
    }
    const publicUrl = copyImage(filePath, id);
    if (id === 'body' || id === 'body1' || id === 'body2') {
      bodyUrls.push(publicUrl);
      console.log(`全身图 ${id} → ${publicUrl}`);
    } else {
      organImageUrls[id] = publicUrl;
      const organ = ORGAN_CATALOG.find((o) => o.id === id);
      console.log(`${organ?.name ?? id} → ${publicUrl}`);
    }
  }

  bodyUrls.sort((a, b) => {
    const ai = bodyOrder.findIndex((k) => a.includes(`/${k}.`));
    const bi = bodyOrder.findIndex((k) => b.includes(`/${k}.`));
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  });

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(OUT_SQL, buildSql(ORGAN_CATALOG, organImageUrls), 'utf8');
  fs.writeFileSync(OUT_IMAGES_TS, buildImagesTs(organImageUrls, bodyUrls), 'utf8');

  console.log('');
  console.log(`已复制 ${Object.keys(organImageUrls).length} 张经络图${bodyUrls.length ? ` + ${bodyUrls.length} 张全身图` : ''}`);
  console.log(`SQL: ${OUT_SQL}`);
  console.log(`前端: ${OUT_IMAGES_TS}`);
  console.log('');
  console.log('下一步:');
  console.log('  1) 若未建表，先在 Supabase 执行 migrations/20260617130000_meridian_organs.sql');
  console.log('  2) 打开 meridian_organs.sql，整段复制到 SQL Editor 执行');
  console.log('  3) 刷新 APP 经络交互页');
}

main();
