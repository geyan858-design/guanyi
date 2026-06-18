/**
 * 经典方剂数据 → Supabase SQL
 *
 * 1. 编辑 src/data/classicFormulas.ts 中的方剂内容
 * 2. npm run classic-formulas
 * 3. 将 supabase/generated/classic_formulas.sql 整段复制到 Supabase SQL Editor 执行
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CLASSIC_FORMULAS } from '../src/data/classicFormulas';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'supabase', 'generated');
const OUT_SQL = path.join(OUT_DIR, 'classic_formulas.sql');

function sqlEscape(s: string) {
  return s.replace(/'/g, "''");
}

function jsonSql(value: unknown) {
  return `'${sqlEscape(JSON.stringify(value))}'::jsonb`;
}

function buildSql() {
  const lines = [
    '-- 自动生成：经典方剂完整数据',
    `-- 生成时间: ${new Date().toISOString()}`,
    '-- 请先执行迁移 supabase/migrations/20260618140000_classic_formulas.sql',
    '-- 再整段复制到 Supabase SQL Editor 执行',
    '',
    'insert into public.classic_formulas (',
    '  id, sort_order, name, source, subtitle, category, indication, composition,',
    '  herbs, pharmacology, case_study, preparation, cautions',
    ') values',
  ];

  const valueLines = CLASSIC_FORMULAS.map((f, i) => {
    const comma = i < CLASSIC_FORMULAS.length - 1 ? ',' : '';
    return `  ('${sqlEscape(f.id)}', ${i}, '${sqlEscape(f.name)}', '${sqlEscape(f.source)}', '${sqlEscape(f.subtitle)}', '${sqlEscape(f.category)}', '${sqlEscape(f.indication)}', '${sqlEscape(f.composition)}', ${jsonSql(f.herbs)}, ${jsonSql(f.pharmacology)}, ${jsonSql(f.caseStudy)}, ${jsonSql(f.preparation)}, ${jsonSql(f.cautions)})${comma}`;
  });

  lines.push(...valueLines);
  lines.push(
    'on conflict (id) do update set',
    '  sort_order = excluded.sort_order,',
    '  name = excluded.name,',
    '  source = excluded.source,',
    '  subtitle = excluded.subtitle,',
    '  category = excluded.category,',
    '  indication = excluded.indication,',
    '  composition = excluded.composition,',
    '  herbs = excluded.herbs,',
    '  pharmacology = excluded.pharmacology,',
    '  case_study = excluded.case_study,',
    '  preparation = excluded.preparation,',
    '  cautions = excluded.cautions;',
    '',
    'select id, sort_order, name from public.classic_formulas order by sort_order;'
  );
  return lines.join('\n');
}

function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(OUT_SQL, buildSql(), 'utf8');
  console.log(`已生成 ${CLASSIC_FORMULAS.length} 条经典方剂 SQL`);
  console.log(`输出: ${OUT_SQL}`);
  console.log('');
  console.log('下一步:');
  console.log('  1) 若未建表，先在 Supabase 执行 migrations/20260618140000_classic_formulas.sql');
  console.log('  2) 打开 classic_formulas.sql，整段复制到 SQL Editor 执行');
}

main();
