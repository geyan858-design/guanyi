/**
 * 同步精选封面、食谱图片，并生成 Supabase SQL
 * npm run daily-content
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FEATURED_ARTICLES } from '../src/data/featuredArticles';
import { RECIPES_CATALOG } from '../src/data/recipesCatalog';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const FEATURED_MANIFEST = path.join(ROOT, 'assets', 'featured', 'images.manifest.txt');
const RECIPE_MANIFEST = path.join(ROOT, 'assets', 'recipes', 'images.manifest.txt');
const PUBLIC_FEATURED = path.join(ROOT, 'public', 'featured');
const PUBLIC_RECIPES = path.join(ROOT, 'public', 'recipes');
const OUT = path.join(ROOT, 'supabase', 'generated');

const IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp']);

const ARCHIVE_SOLAR_MAP: Record<string, string> = {
  lichun: 'lichun.png',
  yushui: 'yushui.png',
  jingzhe: 'jingzhe.png',
  chunfen: 'chunfen.png',
  qingming: 'qingming.png',
};

function sqlEscape(s: string) {
  return s.replace(/'/g, "''");
}

function jsonSql(v: unknown) {
  return `'${sqlEscape(JSON.stringify(v))}'::jsonb`;
}

function parseManifest(file: string): Map<string, string> {
  const map = new Map<string, string>();
  if (!fs.existsSync(file)) return map;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const i = t.indexOf('|');
    if (i <= 0) continue;
    map.set(t.slice(0, i).trim(), t.slice(i + 1).trim().replace(/^["']|["']$/g, ''));
  }
  return map;
}

function copyImage(source: string, destPath: string) {
  const abs = path.isAbsolute(source) ? source : path.resolve(ROOT, source);
  if (!fs.existsSync(abs)) return false;
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.copyFileSync(abs, destPath);
  return true;
}

function resolveFeaturedCovers(manifest: Map<string, string>): Record<string, string> {
  const urls: Record<string, string> = {};
  for (const article of FEATURED_ARTICLES) {
    if (article.id === 'spring-detox-guide') {
      const src = manifest.get('spring-detox');
      const dest = path.join(PUBLIC_FEATURED, 'spring-detox.jpeg');
      if (src && copyImage(src, dest)) {
        urls[article.id] = '/featured/spring-detox.jpeg';
        console.log(`精选封面 → /featured/spring-detox.jpeg`);
      }
      continue;
    }
    const key = article.id.split('-')[0];
    const solar = ARCHIVE_SOLAR_MAP[key];
    if (solar) {
      const src = path.join(ROOT, 'public', 'solar-terms', solar);
      const dest = path.join(PUBLIC_FEATURED, 'archive', `${key}.jpeg`);
      if (copyImage(src, dest)) {
        urls[article.id] = `/featured/archive/${key}.jpeg`;
        console.log(`${article.title} → /featured/archive/${key}.jpeg`);
      }
    }
  }
  return urls;
}

function resolveRecipeImages(manifest: Map<string, string>): Record<string, string> {
  const urls: Record<string, string> = {};
  for (const recipe of RECIPES_CATALOG) {
    const src = manifest.get(recipe.slug);
    if (!src) continue;
    const ext = path.extname(src).toLowerCase() || '.jpg';
    const dest = path.join(PUBLIC_RECIPES, `${recipe.slug.replace('recipe-', '')}${ext}`);
    if (copyImage(src, dest)) {
      const url = `/recipes/${path.basename(dest)}`;
      urls[recipe.slug] = url;
      console.log(`${recipe.name} → ${url}`);
    }
  }
  return urls;
}

function buildFeaturedSql(coverUrls: Record<string, string>) {
  const lines = [
    '-- 自动生成：今日精选 + 往期回顾',
    `-- 生成时间: ${new Date().toISOString()}`,
    '-- 请先执行 migrations/20260618180000_featured_and_recipes_detail.sql',
    '',
    'insert into public.featured_articles (',
    '  id, title, subtitle, summary, content, category, author_name, author_title,',
    '  read_minutes, cover_url, is_today, sort_order, published_at',
    ') values',
  ];
  const values = FEATURED_ARTICLES.map((a, i) => {
    const cover = coverUrls[a.id] ?? a.coverUrl;
    const comma = i < FEATURED_ARTICLES.length - 1 ? ',' : '';
    return `  ('${sqlEscape(a.id)}', '${sqlEscape(a.title)}', '${sqlEscape(a.subtitle)}', '${sqlEscape(a.summary)}', '${sqlEscape(a.content)}', '${sqlEscape(a.category)}', '${sqlEscape(a.authorName)}', '${sqlEscape(a.authorTitle)}', ${a.readMinutes}, '${sqlEscape(cover)}', ${a.isToday}, ${a.sortOrder}, '${a.publishedAt}')${comma}`;
  });
  lines.push(...values);
  lines.push(
    'on conflict (id) do update set',
    '  title = excluded.title, subtitle = excluded.subtitle, summary = excluded.summary,',
    '  content = excluded.content, category = excluded.category,',
    '  author_name = excluded.author_name, author_title = excluded.author_title,',
    '  read_minutes = excluded.read_minutes, cover_url = excluded.cover_url,',
    '  is_today = excluded.is_today, sort_order = excluded.sort_order, published_at = excluded.published_at;',
    '',
    'select id, title, is_today from public.featured_articles order by sort_order;'
  );
  return lines.join('\n');
}

function buildRecipesSql(imageUrls: Record<string, string>) {
  const lines = [
    '-- 自动生成：膳食工坊食谱（含详情）',
    `-- 生成时间: ${new Date().toISOString()}`,
    '',
    'insert into public.recipes (',
    '  name, title, tag, category, slug, image_url, img, summary, description,',
    '  ingredients, steps, duration_minutes, servings, nature, tags, sort_order',
    ') values',
  ];
  const values = RECIPES_CATALOG.map((r, i) => {
    const img = imageUrls[r.slug] ?? r.img;
    const comma = i < RECIPES_CATALOG.length - 1 ? ',' : '';
    return `  ('${sqlEscape(r.name)}', '${sqlEscape(r.name)}', '${sqlEscape(r.tag)}', '${sqlEscape(r.tags[0] ?? r.tag)}', '${sqlEscape(r.slug)}', '${sqlEscape(img)}', '${sqlEscape(img)}', '${sqlEscape(r.summary)}', '${sqlEscape(r.description)}', ${jsonSql(r.ingredients)}, ${jsonSql(r.steps)}, ${r.durationMinutes}, '${sqlEscape(r.servings)}', '${sqlEscape(r.nature)}', ${jsonSql(r.tags)}, ${r.sortOrder})${comma}`;
  });
  lines.push(...values);
  lines.push(
    'on conflict (slug) do update set',
    '  name = excluded.name, title = excluded.title, tag = excluded.tag, category = excluded.category,',
    '  image_url = excluded.image_url, img = excluded.img, summary = excluded.summary,',
    '  description = excluded.description, ingredients = excluded.ingredients, steps = excluded.steps,',
    '  duration_minutes = excluded.duration_minutes, servings = excluded.servings,',
    '  nature = excluded.nature, tags = excluded.tags, sort_order = excluded.sort_order;',
    '',
    'select slug, name, tag from public.recipes order by sort_order;'
  );
  return lines.join('\n');
}

function main() {
  fs.mkdirSync(OUT, { recursive: true });
  fs.mkdirSync(PUBLIC_FEATURED, { recursive: true });
  fs.mkdirSync(PUBLIC_RECIPES, { recursive: true });

  const featuredCovers = resolveFeaturedCovers(parseManifest(FEATURED_MANIFEST));
  const recipeImages = resolveRecipeImages(parseManifest(RECIPE_MANIFEST));

  fs.writeFileSync(path.join(OUT, 'featured_articles.sql'), buildFeaturedSql(featuredCovers), 'utf8');
  fs.writeFileSync(path.join(OUT, 'recipes_full.sql'), buildRecipesSql(recipeImages), 'utf8');

  console.log('');
  console.log('SQL: supabase/generated/featured_articles.sql');
  console.log('SQL: supabase/generated/recipes_full.sql');
}

main();
