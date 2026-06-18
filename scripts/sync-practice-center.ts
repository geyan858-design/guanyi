/**
 * 养生实践中心 → Supabase SQL
 * npm run practice-center
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PRACTICE_SEASONAL_SPECIALS, PRACTICE_TASKS } from '../src/data/practiceCenter';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'supabase', 'generated', 'practice_center.sql');

function sqlEscape(s: string) {
  return s.replace(/'/g, "''");
}

function jsonSql(v: unknown) {
  return `'${sqlEscape(JSON.stringify(v))}'::jsonb`;
}

function buildSql() {
  const lines = [
    '-- 自动生成：养生实践中心',
    `-- 生成时间: ${new Date().toISOString()}`,
    '-- 请先执行 supabase/migrations/20260618190000_practice_center.sql',
    '',
    'insert into public.practice_tasks (',
    '  slug, block_key, block_title, hour_label, hour_range, period,',
    '  title, subtitle, hint, description, sort_order, published',
    ') values',
  ];

  const taskValues = PRACTICE_TASKS.map((t, i) => {
    const comma = i < PRACTICE_TASKS.length - 1 ? ',' : '';
    return `  ('${sqlEscape(t.id)}', '${sqlEscape(t.blockKey)}', '${sqlEscape(t.blockTitle)}', '${sqlEscape(t.hourLabel)}', '${sqlEscape(t.hourRange)}', '${sqlEscape(t.period)}', '${sqlEscape(t.title)}', ${t.subtitle ? `'${sqlEscape(t.subtitle)}'` : 'null'}, ${t.hint ? `'${sqlEscape(t.hint)}'` : 'null'}, ${t.description ? `'${sqlEscape(t.description)}'` : 'null'}, ${t.sortOrder}, true)${comma}`;
  });
  lines.push(...taskValues);
  lines.push(
    'on conflict (slug) do update set',
    '  block_key = excluded.block_key, block_title = excluded.block_title,',
    '  hour_label = excluded.hour_label, hour_range = excluded.hour_range,',
    '  period = excluded.period, title = excluded.title, subtitle = excluded.subtitle,',
    '  hint = excluded.hint, description = excluded.description,',
    '  sort_order = excluded.sort_order, published = excluded.published;',
    '',
    'insert into public.practice_seasonal_specials (',
    '  id, solar_term_index, badge, title, summary, steps, action_label, duration_minutes, sort_order, published',
    ') values'
  );

  const seasonalValues = PRACTICE_SEASONAL_SPECIALS.map((s, i) => {
    const comma = i < PRACTICE_SEASONAL_SPECIALS.length - 1 ? ',' : '';
    const dur = s.durationMinutes ?? 'null';
    return `  ('${sqlEscape(s.id)}', ${s.solarTermIndex}, '${sqlEscape(s.badge)}', '${sqlEscape(s.title)}', '${sqlEscape(s.summary)}', ${jsonSql(s.steps)}, '${sqlEscape(s.actionLabel)}', ${dur}, ${s.sortOrder}, true)${comma}`;
  });
  lines.push(...seasonalValues);
  lines.push(
    'on conflict (id) do update set',
    '  solar_term_index = excluded.solar_term_index, badge = excluded.badge,',
    '  title = excluded.title, summary = excluded.summary, steps = excluded.steps,',
    '  action_label = excluded.action_label, duration_minutes = excluded.duration_minutes,',
    '  sort_order = excluded.sort_order, published = excluded.published;',
    '',
    'select slug, title, period from public.practice_tasks order by sort_order;',
    'select id, badge, solar_term_index from public.practice_seasonal_specials order by sort_order;'
  );

  return lines.join('\n');
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, buildSql(), 'utf8');
console.log(`已生成 ${PRACTICE_TASKS.length} 条任务 + ${PRACTICE_SEASONAL_SPECIALS.length} 条节气特供 → ${OUT}`);
