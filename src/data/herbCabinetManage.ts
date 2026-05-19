import { supabase } from '../lib/supabaseClient';
import { invalidateHerbsListCache } from './content';

/** 内置药柜（与百科页一致） */
export const BUILTIN_CABINET_TITLES = ['解表药', '清热药', '补益药', '理气药'] as const;

export type HerbCabinetRow = {
  id: string;
  title: string;
  sort_order: number;
};

export type HerbSubmissionRow = {
  id: string;
  cabinet_title: string;
  name: string;
  latin: string | null;
  effect: string | null;
  image_url: string | null;
  status: 'pending' | 'approved' | 'rejected';
  user_id: string;
  admin_note: string | null;
  reviewed_at: string | null;
  created_at: string;
};

const LS_CABINETS = 'guanyi_herb_cabinets_v1';
const LS_SUBMISSIONS = 'guanyi_herb_submissions_v1';

function readLocalCabinets(): HerbCabinetRow[] {
  try {
    const raw = localStorage.getItem(LS_CABINETS);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as HerbCabinetRow[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalCabinets(rows: HerbCabinetRow[]) {
  localStorage.setItem(LS_CABINETS, JSON.stringify(rows));
}

function readLocalSubmissions(): HerbSubmissionRow[] {
  try {
    const raw = localStorage.getItem(LS_SUBMISSIONS);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as HerbSubmissionRow[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalSubmissions(rows: HerbSubmissionRow[]) {
  localStorage.setItem(LS_SUBMISSIONS, JSON.stringify(rows));
}

function parseEnvList(raw: string | undefined): Set<string> {
  if (!raw?.trim()) return new Set();
  return new Set(
    raw
      .split(/[,;\s]+/)
      .map((s) => s.trim())
      .filter(Boolean)
  );
}

/** 前端展示用：.env 管理员邮箱/昵称（与 Supabase app_admins 表配合） */
export function isHerbAdminUser(user: {
  email?: string | null;
  user_metadata?: Record<string, unknown>;
} | null | undefined): boolean {
  if (!user) return false;
  const emailSet = new Set(
    [...parseEnvList(import.meta.env.VITE_HERB_ADMIN_EMAILS as string | undefined)].map((s) =>
      s.toLowerCase()
    )
  );
  const nameSet = parseEnvList(import.meta.env.VITE_HERB_ADMIN_NAMES as string | undefined);
  const email = user.email?.trim().toLowerCase();
  const displayName = String(user.user_metadata?.full_name ?? '').trim();
  if (email && emailSet.has(email)) return true;
  if (displayName && nameSet.has(displayName)) return true;
  return false;
}

/** @deprecated 使用 isHerbAdminUser */
export function isHerbAdminEmail(email: string | undefined | null): boolean {
  if (!email?.trim()) return false;
  const emailSet = parseEnvList(import.meta.env.VITE_HERB_ADMIN_EMAILS as string | undefined);
  return emailSet.has(email.trim().toLowerCase());
}

const CABINET_CACHE_TTL_MS = 60_000;
let cabinetCache: { rows: HerbCabinetRow[]; usedLocal: boolean; expiresAt: number } | null = null;
let cabinetInflight: Promise<{ rows: HerbCabinetRow[]; error: string | null; usedLocal: boolean }> | null = null;

export function invalidateCustomCabinetsCache() {
  cabinetCache = null;
  cabinetInflight = null;
}

export async function fetchCustomCabinets(options?: {
  force?: boolean;
}): Promise<{ rows: HerbCabinetRow[]; error: string | null; usedLocal: boolean }> {
  if (!options?.force && cabinetCache && Date.now() < cabinetCache.expiresAt) {
    return { rows: cabinetCache.rows, error: null, usedLocal: cabinetCache.usedLocal };
  }
  if (!options?.force && cabinetInflight) {
    return cabinetInflight;
  }

  const run = (async () => {
    if (!supabase) {
      const rows = readLocalCabinets();
      return { rows, error: null, usedLocal: true };
    }
    const { data, error } = await supabase
      .from('herb_cabinets')
      .select('id,title,sort_order')
      .order('sort_order', { ascending: true });
    if (error) {
      return { rows: readLocalCabinets(), error: error.message, usedLocal: true };
    }
    const rows = (data ?? []).map((r: any) => ({
      id: String(r.id),
      title: String(r.title ?? ''),
      sort_order: typeof r.sort_order === 'number' ? r.sort_order : 100,
    }));
    return { rows, error: null, usedLocal: false };
  })().then((res) => {
    if (!res.error) {
      cabinetCache = { rows: res.rows, usedLocal: res.usedLocal, expiresAt: Date.now() + CABINET_CACHE_TTL_MS };
    }
    return res;
  });

  cabinetInflight = run.finally(() => {
    cabinetInflight = null;
  });
  return cabinetInflight;
}

export async function createCustomCabinet(title: string, sortOrder = 100): Promise<{ ok: boolean; error: string | null }> {
  const t = title.trim();
  if (!t) return { ok: false, error: '药柜名称不能为空' };
  if ((BUILTIN_CABINET_TITLES as readonly string[]).includes(t)) {
    return { ok: false, error: '该名称为系统内置药柜，无需重复创建' };
  }
  if (!supabase) {
    const existing = readLocalCabinets();
    if (existing.some((c) => c.title === t)) return { ok: false, error: '已存在同名药柜' };
    const id = crypto.randomUUID();
    writeLocalCabinets([...existing, { id, title: t, sort_order: sortOrder }]);
    invalidateCustomCabinetsCache();
    return { ok: true, error: null };
  }
  const { error } = await supabase.from('herb_cabinets').insert({ title: t, sort_order: sortOrder });
  if (error) return { ok: false, error: error.message };
  invalidateCustomCabinetsCache();
  return { ok: true, error: null };
}

export async function submitHerbToCabinet(input: {
  cabinetTitle: string;
  name: string;
  latin?: string;
  effect?: string;
  imageUrl?: string;
  userId: string;
}): Promise<{ ok: boolean; error: string | null }> {
  const cabinet = input.cabinetTitle.trim();
  const name = input.name.trim();
  if (!cabinet || !name) return { ok: false, error: '药柜与药品名称不能为空' };
  if (!supabase) {
    const rows = readLocalSubmissions();
    const row: HerbSubmissionRow = {
      id: crypto.randomUUID(),
      cabinet_title: cabinet,
      name,
      latin: input.latin?.trim() || null,
      effect: input.effect?.trim() || null,
      image_url: input.imageUrl?.trim() || null,
      status: 'pending',
      user_id: input.userId || 'local',
      admin_note: null,
      reviewed_at: null,
      created_at: new Date().toISOString(),
    };
    writeLocalSubmissions([row, ...rows]);
    return { ok: true, error: null };
  }
  const { error } = await supabase.from('herb_submissions').insert({
    cabinet_title: cabinet,
    name,
    latin: input.latin?.trim() || null,
    effect: input.effect?.trim() || null,
    image_url: input.imageUrl?.trim() || null,
  });
  if (error) return { ok: false, error: error.message };
  return { ok: true, error: null };
}

function mapSubmission(r: any): HerbSubmissionRow {
  return {
    id: String(r.id),
    cabinet_title: String(r.cabinet_title ?? ''),
    name: String(r.name ?? ''),
    latin: r.latin ?? null,
    effect: r.effect ?? null,
    image_url: r.image_url ?? null,
    status: r.status as HerbSubmissionRow['status'],
    user_id: String(r.user_id ?? ''),
    admin_note: r.admin_note ?? null,
    reviewed_at: r.reviewed_at ?? null,
    created_at: r.created_at ?? new Date().toISOString(),
  };
}

export async function fetchPendingSubmissions(): Promise<{ rows: HerbSubmissionRow[]; error: string | null }> {
  if (!supabase) {
    const rows = readLocalSubmissions().filter((s) => s.status === 'pending');
    return { rows, error: null };
  }
  const { data, error } = await supabase
    .from('herb_submissions')
    .select('*')
    .eq('status', 'pending')
    .order('created_at', { ascending: false });
  if (error) return { rows: [], error: error.message };
  return { rows: (data ?? []).map(mapSubmission), error: null };
}

export async function fetchMySubmissions(userId: string): Promise<{ rows: HerbSubmissionRow[]; error: string | null }> {
  if (!supabase) {
    const rows = readLocalSubmissions().filter((s) => s.user_id === userId || userId === 'local');
    return { rows, error: null };
  }
  const { data, error } = await supabase
    .from('herb_submissions')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) return { rows: [], error: error.message };
  return { rows: (data ?? []).map(mapSubmission), error: null };
}

export async function approveHerbSubmission(
  row: HerbSubmissionRow
): Promise<{ ok: boolean; error: string | null }> {
  if (!supabase) {
    const all = readLocalSubmissions();
    const next = all.map((s) =>
      s.id === row.id
        ? { ...s, status: 'approved' as const, reviewed_at: new Date().toISOString(), admin_note: s.admin_note }
        : s
    );
    writeLocalSubmissions(next);
    return { ok: true, error: null };
  }
  const { error: insErr } = await supabase.from('herbs').insert({
    name: row.name,
    latin: row.latin,
    category: row.cabinet_title,
    effect: row.effect,
    image_url: row.image_url,
    tag: row.effect?.slice(0, 20) ?? row.name,
  });
  if (insErr) return { ok: false, error: insErr.message };
  invalidateHerbsListCache();
  const { error: updErr } = await supabase
    .from('herb_submissions')
    .update({
      status: 'approved',
      reviewed_at: new Date().toISOString(),
    })
    .eq('id', row.id);
  if (updErr) return { ok: false, error: updErr.message };
  return { ok: true, error: null };
}

export async function rejectHerbSubmission(
  id: string,
  note?: string
): Promise<{ ok: boolean; error: string | null }> {
  if (!supabase) {
    const all = readLocalSubmissions();
    writeLocalSubmissions(
      all.map((s) =>
        s.id === id
          ? {
              ...s,
              status: 'rejected' as const,
              reviewed_at: new Date().toISOString(),
              admin_note: note?.trim() || s.admin_note,
            }
          : s
      )
    );
    return { ok: true, error: null };
  }
  const { error } = await supabase
    .from('herb_submissions')
    .update({
      status: 'rejected',
      reviewed_at: new Date().toISOString(),
      admin_note: note?.trim() || null,
    })
    .eq('id', id);
  if (error) return { ok: false, error: error.message };
  return { ok: true, error: null };
}

/** 合并内置 + 自定义药柜标题（去重） */
export function mergeCabinetTitles(custom: HerbCabinetRow[]): string[] {
  const builtin = [...BUILTIN_CABINET_TITLES] as string[];
  const seen = new Set<string>(builtin);
  const out = [...builtin];
  for (const c of custom) {
    const t = c.title.trim();
    if (!t || seen.has(t)) continue;
    seen.add(t);
    out.push(t);
  }
  return out;
}
