/**
 * 本草图片同步脚本
 *
 * 用法（推荐，图片固定在 APP 内，无需 Supabase Storage）：
 *   1. 把图片复制到 public/herbs/分类名/药材名.jpg  （如 public/herbs/理气药/香附.jpg）
 *   2. npm run herb-images
 *   3. 打开 supabase/generated/herb_images.sql，整段复制到 Supabase SQL Editor 执行
 *
 * 可选（上传到 Supabase Storage，需 .env 配置 SUPABASE_SERVICE_ROLE_KEY）：
 *   npm run herb-images -- --upload
 */
import { createClient } from '@supabase/supabase-js';
import { config } from 'dotenv';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const HERBS_DIR = path.join(ROOT, 'public', 'herbs');
const OUT_DIR = path.join(ROOT, 'supabase', 'generated');
const OUT_FILE = path.join(OUT_DIR, 'herb_images.sql');

const IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);
const BUCKET = 'herb-images';
const uploadMode = process.argv.includes('--upload');

type HerbImageRow = {
  category: string;
  name: string;
  relativePath: string;
  absPath: string;
};

function walkHerbImages(dir: string, category = ''): HerbImageRow[] {
  if (!fs.existsSync(dir)) return [];
  const rows: HerbImageRow[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const nextCategory = category || entry.name;
      rows.push(...walkHerbImages(full, nextCategory));
      continue;
    }
    const ext = path.extname(entry.name).toLowerCase();
    if (!IMAGE_EXT.has(ext)) continue;
    if (!category) {
      console.warn(`跳过（请放入分类子文件夹）: ${full}`);
      continue;
    }
    const name = path.basename(entry.name, ext);
    const relativePath = `/herbs/${category}/${entry.name}`.replace(/\\/g, '/');
    rows.push({ category, name, relativePath, absPath: full });
  }
  return rows;
}

function sqlEscape(s: string) {
  return s.replace(/'/g, "''");
}

function buildLocalSql(rows: HerbImageRow[]) {
  const lines = [
    '-- 自动生成：本地 public/herbs 图片 → herbs 表 image_url',
    `-- 生成时间: ${new Date().toISOString()}`,
    '-- 在 Supabase SQL Editor 整段粘贴执行',
    '',
  ];
  if (rows.length === 0) {
    lines.push('-- 未找到图片。请将文件放入 public/herbs/分类名/药材名.jpg');
    return lines.join('\n');
  }
  for (const row of rows) {
    const url = sqlEscape(row.relativePath);
    lines.push(
      `update public.herbs set image_url = '${url}', img = '${url}' where name = '${sqlEscape(row.name)}';`
    );
  }
  lines.push('');
  lines.push('-- 验证');
  lines.push('select name, category, image_url from public.herbs order by category, name;');
  return lines.join('\n');
}

function buildStorageSql(rows: HerbImageRow[], baseUrl: string) {
  const lines = [
    '-- 自动生成：Supabase Storage 公开 URL → herbs 表 image_url',
    `-- 生成时间: ${new Date().toISOString()}`,
    '-- 在 Supabase SQL Editor 整段粘贴执行',
    '',
  ];
  for (const row of rows) {
    const storagePath = `${row.category}/${path.basename(row.absPath)}`;
    const publicUrl = `${baseUrl}/storage/v1/object/public/${BUCKET}/${encodeURI(storagePath).replace(/%2F/g, '/')}`;
    const url = sqlEscape(publicUrl);
    lines.push(
      `update public.herbs set image_url = '${url}', img = '${url}' where name = '${sqlEscape(row.name)}';`
    );
  }
  lines.push('');
  lines.push('select name, category, image_url from public.herbs order by category, name;');
  return lines.join('\n');
}

async function uploadToStorage(rows: HerbImageRow[], supabaseUrl: string, serviceKey: string) {
  const supabase = createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  for (const row of rows) {
    const storagePath = `${row.category}/${path.basename(row.absPath)}`;
    const buf = fs.readFileSync(row.absPath);
    const ext = path.extname(row.absPath).toLowerCase();
    const contentType =
      ext === '.png'
        ? 'image/png'
        : ext === '.webp'
          ? 'image/webp'
          : ext === '.gif'
            ? 'image/gif'
            : 'image/jpeg';

    const { error } = await supabase.storage.from(BUCKET).upload(storagePath, buf, {
      upsert: true,
      contentType,
    });
    if (error) {
      throw new Error(`上传失败 ${storagePath}: ${error.message}`);
    }
    console.log(`已上传: ${storagePath}`);
  }

  return buildStorageSql(rows, supabaseUrl.replace(/\/$/, ''));
}

async function main() {
  if (!fs.existsSync(HERBS_DIR)) {
    fs.mkdirSync(HERBS_DIR, { recursive: true });
  }

  const rows = walkHerbImages(HERBS_DIR);
  fs.mkdirSync(OUT_DIR, { recursive: true });

  let sql: string;
  if (uploadMode) {
    const url = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) {
      console.error('上传模式需要 .env 中配置 VITE_SUPABASE_URL 与 SUPABASE_SERVICE_ROLE_KEY');
      process.exit(1);
    }
    if (rows.length === 0) {
      sql = buildLocalSql(rows);
    } else {
      sql = await uploadToStorage(rows, url, key);
    }
  } else {
    sql = buildLocalSql(rows);
  }

  fs.writeFileSync(OUT_FILE, sql, 'utf8');

  console.log('');
  console.log(`扫描目录: ${HERBS_DIR}`);
  console.log(`找到 ${rows.length} 张图片`);
  if (rows.length > 0) {
    for (const r of rows) {
      console.log(`  · ${r.category} / ${r.name} → ${r.relativePath}`);
    }
  }
  console.log('');
  console.log(`已生成: ${OUT_FILE}`);
  console.log('下一步: 打开该文件，整段复制到 Supabase SQL Editor 执行即可。');
  if (!uploadMode) {
    console.log('（图片随 APP 打包，路径以 /herbs/ 开头，无需 Storage 手动上传）');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
