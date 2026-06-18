/**
 * 二十四节气背景图一键同步
 *
 * 1. 在 assets/solar-terms/images.manifest.txt 填写 sourceDir 或「节气名|本地路径」
 * 2. npm run solar-term-images
 * 3. 将 supabase/generated/solar_terms.sql 整段复制到 Supabase SQL Editor 执行
 *
 * 图片会复制到 public/solar-terms/，APP 与数据库 background_url 自动填好。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SOLAR_TERMS_ORDER } from '../src/data/solarTerms';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const MANIFEST = path.join(ROOT, 'assets', 'solar-terms', 'images.manifest.txt');
const PUBLIC_DIR = path.join(ROOT, 'public', 'solar-terms');
const OUT_DIR = path.join(ROOT, 'supabase', 'generated');
const OUT_SQL = path.join(OUT_DIR, 'solar_terms.sql');
const OUT_IMAGES_TS = path.join(ROOT, 'src', 'data', 'solarTermBackgrounds.generated.ts');

const IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);
const NAME_TO_INDEX = Object.fromEntries(SOLAR_TERMS_ORDER.map((t) => [t.name, t.index]));

function sqlEscape(s: string) {
  return s.replace(/'/g, "''");
}

function slugify(name: string): string {
  const map: Record<string, string> = {
    立春: 'lichun',
    雨水: 'yushui',
    惊蛰: 'jingzhe',
    春分: 'chunfen',
    清明: 'qingming',
    谷雨: 'guyu',
    立夏: 'lixia',
    小满: 'xiaoman',
    芒种: 'mangzhong',
    夏至: 'xiazhi',
    小暑: 'xiaoshu',
    大暑: 'dashu',
    立秋: 'liqiu',
    处暑: 'chushu',
    白露: 'bailu',
    秋分: 'qiufen',
    寒露: 'hanlu',
    霜降: 'shuangjiang',
    立冬: 'lidong',
    小雪: 'xiaoxue',
    大雪: 'daxue',
    冬至: 'dongzhi',
    小寒: 'xiaohan',
    大寒: 'dahan',
  };
  return map[name] ?? name;
}

function parseManifest(content: string): { sourceDir?: string; entries: Map<string, string> } {
  let sourceDir: string | undefined;
  const entries = new Map<string, string>();
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const pipe = trimmed.indexOf('|');
    if (pipe <= 0) continue;
    const key = trimmed.slice(0, pipe).trim();
    const filePath = trimmed.slice(pipe + 1).trim().replace(/^["']|["']$/g, '');
    if (!filePath) continue;
    if (key === 'sourceDir') sourceDir = filePath;
    else entries.set(key, filePath);
  }
  return { sourceDir, entries };
}

function walkImages(dir: string): Map<string, string> {
  const map = new Map<string, string>();
  if (!fs.existsSync(dir)) return map;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      for (const [k, v] of walkImages(full)) map.set(k, v);
      continue;
    }
    const ext = path.extname(entry.name).toLowerCase();
    if (!IMAGE_EXT.has(ext)) continue;
    const name = path.basename(entry.name, ext);
    if (NAME_TO_INDEX[name] !== undefined) map.set(name, full);
  }
  return map;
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
  return `/solar-terms/${destName}`;
}

function buildSql(backgroundUrls: Record<number, string>) {
  const lines = [
    '-- 自动生成：二十四节气背景图',
    `-- 生成时间: ${new Date().toISOString()}`,
    '-- 请先执行迁移 supabase/migrations/20260618120000_solar_terms.sql',
    '-- 再整段复制到 Supabase SQL Editor 执行',
    '',
    'insert into public.solar_terms (index, name, background_url) values',
  ];

  const valueLines = SOLAR_TERMS_ORDER.map((term, i) => {
    const url = backgroundUrls[term.index];
    const urlSql = url ? `'${sqlEscape(url)}'` : 'null';
    const comma = i < SOLAR_TERMS_ORDER.length - 1 ? ',' : '';
    return `  (${term.index}, '${sqlEscape(term.name)}', ${urlSql})${comma}`;
  });

  lines.push(...valueLines);
  lines.push(
    'on conflict (index) do update set',
    '  name = excluded.name,',
    '  background_url = excluded.background_url;',
    '',
    'select index, name, background_url from public.solar_terms order by index;'
  );
  return lines.join('\n');
}

function buildImagesTs(backgroundUrls: Record<number, string>) {
  const entries = SOLAR_TERMS_ORDER.map((term) => {
    const url = backgroundUrls[term.index];
    return url ? `  ${term.index}: '${url}', // ${term.name}` : `  ${term.index}: null, // ${term.name}`;
  }).join('\n');

  return `/** 自动生成，请勿手改。运行 npm run solar-term-images 更新 */
export const SOLAR_TERM_BACKGROUND_URLS: Record<number, string | null> = {
${entries}
};

export function getSolarTermBackgroundUrl(index: number): string | null {
  const n = ((index % 24) + 24) % 24;
  return SOLAR_TERM_BACKGROUND_URLS[n] ?? null;
}
`;
}

function main() {
  if (!fs.existsSync(MANIFEST)) {
    console.error(`请先编辑清单文件: ${MANIFEST}`);
    process.exit(1);
  }

  const { sourceDir, entries } = parseManifest(fs.readFileSync(MANIFEST, 'utf8'));
  const resolved = new Map<string, string>();

  if (sourceDir) {
    for (const [name, filePath] of walkImages(sourceDir)) {
      resolved.set(name, filePath);
    }
  }
  for (const [name, filePath] of entries) {
    resolved.set(name, filePath);
  }

  if (resolved.size === 0) {
    console.error('未找到任何节气图片。请检查 sourceDir 或逐条路径。');
    process.exit(1);
  }

  const backgroundUrls: Record<number, string> = {};
  for (const term of SOLAR_TERMS_ORDER) {
    const source = resolved.get(term.name);
    if (!source) {
      console.warn(`缺少背景图：${term.name}`);
      continue;
    }
    const publicUrl = copyImage(source, slugify(term.name));
    backgroundUrls[term.index] = publicUrl;
    console.log(`${term.name} → ${publicUrl}`);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(OUT_SQL, buildSql(backgroundUrls), 'utf8');
  fs.writeFileSync(OUT_IMAGES_TS, buildImagesTs(backgroundUrls), 'utf8');

  console.log('');
  console.log(`已同步 ${Object.keys(backgroundUrls).length}/24 张节气背景图`);
  console.log(`SQL: ${OUT_SQL}`);
  console.log(`前端: ${OUT_IMAGES_TS}`);
  console.log('');
  console.log('下一步:');
  console.log('  1) 若未建表，先在 Supabase 执行 migrations/20260618120000_solar_terms.sql');
  console.log('  2) 打开 solar_terms.sql，整段复制到 SQL Editor 执行');
  console.log('  3) 刷新 APP 首页节气轮播');
}

main();
