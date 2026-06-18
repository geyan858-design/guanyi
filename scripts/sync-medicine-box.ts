/**
 * 智能药箱 → Supabase SQL
 * npm run medicine-box
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MEDICINE_CATALOG, MEDICINE_SEASONAL_TIPS } from '../src/data/medicineBoxCatalog';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'supabase', 'generated', 'medicine_box.sql');

function sqlEscape(s: string) {
  return s.replace(/'/g, "''");
}

function buildSql() {
  const lines = [
    '-- 自动生成：智能药箱',
    `-- 生成时间: ${new Date().toISOString()}`,
    '-- 请先执行 supabase/migrations/20260618210000_medicine_box.sql',
    '',
    '-- delete from public.medicine_items where slug is null;',
    '',
    'insert into public.medicine_items (',
    '  slug, name, spec, tag, effect, category, batch_no, expiry_label, expiry_status, description, sort_order, published',
    ') values',
  ];

  const medValues = MEDICINE_CATALOG.map((m, i) => {
    const comma = i < MEDICINE_CATALOG.length - 1 ? ',' : '';
    const batch = m.batchNo ? `'${sqlEscape(m.batchNo)}'` : 'null';
    const expiryLabel = m.expiryLabel ? `'${sqlEscape(m.expiryLabel)}'` : 'null';
    const desc = m.description ? `'${sqlEscape(m.description)}'` : 'null';
    return `  ('${sqlEscape(m.id)}', '${sqlEscape(m.name)}', '${sqlEscape(m.spec)}', '${sqlEscape(m.tag)}', '${sqlEscape(m.effect)}', '${sqlEscape(m.category)}', ${batch}, ${expiryLabel}, '${sqlEscape(m.expiryStatus)}', ${desc}, ${m.sortOrder}, true)${comma}`;
  });
  lines.push(...medValues);
  lines.push(
    'on conflict (slug) do update set',
    '  name = excluded.name, spec = excluded.spec, tag = excluded.tag, effect = excluded.effect,',
    '  category = excluded.category, batch_no = excluded.batch_no, expiry_label = excluded.expiry_label,',
    '  expiry_status = excluded.expiry_status, description = excluded.description,',
    '  sort_order = excluded.sort_order, published = excluded.published;',
    '',
    'insert into public.medicine_box_tips (',
    '  id, solar_term_index, badge, title, summary, image_url, link_path, sort_order, published',
    ') values'
  );

  const tipValues = MEDICINE_SEASONAL_TIPS.map((t, i) => {
    const comma = i < MEDICINE_SEASONAL_TIPS.length - 1 ? ',' : '';
    return `  ('${sqlEscape(t.id)}', ${t.solarTermIndex}, '${sqlEscape(t.badge)}', '${sqlEscape(t.title)}', '${sqlEscape(t.summary)}', null, '${sqlEscape(t.linkPath)}', ${t.sortOrder}, true)${comma}`;
  });
  lines.push(...tipValues);
  lines.push(
    'on conflict (id) do update set',
    '  solar_term_index = excluded.solar_term_index, badge = excluded.badge,',
    '  title = excluded.title, summary = excluded.summary, image_url = excluded.image_url,',
    '  link_path = excluded.link_path, sort_order = excluded.sort_order, published = excluded.published;',
    '',
    'select slug, name, category, expiry_status from public.medicine_items order by sort_order;',
    'select id, badge, solar_term_index from public.medicine_box_tips order by sort_order;'
  );

  return lines.join('\n');
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, buildSql(), 'utf8');
console.log(
  `已生成 ${MEDICINE_CATALOG.length} 条药品 + ${MEDICINE_SEASONAL_TIPS.length} 条时令推荐 → ${OUT}`
);
