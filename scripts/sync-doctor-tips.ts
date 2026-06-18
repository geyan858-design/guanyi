/**
 * 名医妙招 → Supabase SQL
 * npm run doctor-tips
 * 将 supabase/generated/doctor_tips.sql 复制到 Supabase SQL Editor 执行
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DOCTOR_TIPS } from '../src/data/doctorTips';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'supabase', 'generated', 'doctor_tips.sql');

function sqlEscape(s: string) {
  return s.replace(/'/g, "''");
}

function jsonSql(v: unknown) {
  return `'${sqlEscape(JSON.stringify(v))}'::jsonb`;
}

function buildSql() {
  const lines = [
    '-- 自动生成：名医养生妙招',
    `-- 生成时间: ${new Date().toISOString()}`,
    '-- 请先执行 supabase/migrations/20260618160000_doctor_tips.sql',
    '',
    'insert into public.doctor_tips (',
    '  id, title, doctor_name, doctor_title, summary, content, season, tags, sort_order, published',
    ') values',
  ];

  const values = DOCTOR_TIPS.map((t, i) => {
    const comma = i < DOCTOR_TIPS.length - 1 ? ',' : '';
    return `  ('${sqlEscape(t.id)}', '${sqlEscape(t.title)}', '${sqlEscape(t.doctorName)}', '${sqlEscape(t.doctorTitle)}', '${sqlEscape(t.summary)}', '${sqlEscape(t.content)}', '${sqlEscape(t.season)}', ${jsonSql(t.tags)}, ${i}, true)${comma}`;
  });

  lines.push(...values);
  lines.push(
    'on conflict (id) do update set',
    '  title = excluded.title,',
    '  doctor_name = excluded.doctor_name,',
    '  doctor_title = excluded.doctor_title,',
    '  summary = excluded.summary,',
    '  content = excluded.content,',
    '  season = excluded.season,',
    '  tags = excluded.tags,',
    '  sort_order = excluded.sort_order,',
    '  published = excluded.published;',
    '',
    'select id, title, doctor_name from public.doctor_tips order by sort_order;'
  );
  return lines.join('\n');
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, buildSql(), 'utf8');
console.log(`已生成 ${DOCTOR_TIPS.length} 条妙招 SQL → ${OUT}`);
