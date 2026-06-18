import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function loadEnv(path: string) {
  const text = readFileSync(path, 'utf8');
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq < 1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    process.env[key] = val;
  }
}

function run(cmd: string, args: string[]) {
  const r = spawnSync(cmd, args, { stdio: 'inherit', shell: process.platform === 'win32', cwd: root });
  if (r.status !== 0) process.exit(r.status ?? 1);
}

loadEnv(resolve(root, '.env'));

const url = process.env.VITE_SUPABASE_URL?.trim();
const apiKey = process.env.KIMI_API_KEY?.trim();
if (!url) {
  console.error('Missing VITE_SUPABASE_URL in .env');
  process.exit(1);
}
if (!apiKey) {
  console.error('Missing KIMI_API_KEY in .env');
  process.exit(1);
}

const m = url.match(/^https:\/\/([a-z0-9]+)\.supabase\.co\/?$/i);
if (!m) {
  console.error('Cannot parse project ref from VITE_SUPABASE_URL:', url);
  process.exit(1);
}
const projectRef = m[1];

console.log('Project ref:', projectRef);
console.log('Setting secret KIMI_API_KEY ...');
run('npx', ['supabase', 'secrets', 'set', `KIMI_API_KEY=${apiKey}`, '--project-ref', projectRef]);

if (process.env.KIMI_MODEL?.trim()) {
  console.log('Setting KIMI_MODEL ...');
  run('npx', ['supabase', 'secrets', 'set', `KIMI_MODEL=${process.env.KIMI_MODEL.trim()}`, '--project-ref', projectRef]);
}

console.log('Deploying kimi-chat ...');
run('npx', ['supabase', 'functions', 'deploy', 'kimi-chat', '--project-ref', projectRef]);

console.log('\nDone. Restart npm run dev and open /ai to test.');
