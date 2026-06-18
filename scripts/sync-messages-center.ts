/**
 * 消息中心 → Supabase SQL
 * npm run messages-center
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MESSAGES_CATALOG } from '../src/data/messagesCatalog';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'supabase', 'generated', 'messages_center.sql');

function sqlEscape(s: string) {
  return s.replace(/'/g, "''");
}

function buildSql() {
  const lines = [
    '-- 自动生成：消息中心',
    `-- 生成时间: ${new Date().toISOString()}`,
    '-- 请先执行 supabase/migrations/20260618200000_messages_center.sql',
    '',
    '-- 可选：清理无 slug 的旧种子数据',
    '-- delete from public.messages where slug is null;',
    '',
    'insert into public.messages (',
    '  slug, type, title, time_label, content, link_path, sort_order, published',
    ') values',
  ];

  const values = MESSAGES_CATALOG.map((m, i) => {
    const comma = i < MESSAGES_CATALOG.length - 1 ? ',' : '';
    const link = m.linkPath ? `'${sqlEscape(m.linkPath)}'` : 'null';
    return `  ('${sqlEscape(m.id)}', '${sqlEscape(m.type)}', '${sqlEscape(m.title)}', '${sqlEscape(m.timeLabel)}', '${sqlEscape(m.content)}', ${link}, ${m.sortOrder}, true)${comma}`;
  });

  lines.push(...values);
  lines.push(
    'on conflict (slug) do update set',
    '  type = excluded.type, title = excluded.title, time_label = excluded.time_label,',
    '  content = excluded.content, link_path = excluded.link_path,',
    '  sort_order = excluded.sort_order, published = excluded.published;',
    '',
    'select slug, type, title, time_label from public.messages order by sort_order;'
  );

  return lines.join('\n');
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, buildSql(), 'utf8');
console.log(`已生成 ${MESSAGES_CATALOG.length} 条消息 SQL → ${OUT}`);
