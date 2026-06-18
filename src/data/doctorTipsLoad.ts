import { supabase, hasSupabaseConfig } from '../lib/supabaseClient';
import { DOCTOR_TIPS, getDoctorTipById, type DoctorTip } from './doctorTips';

export type DoctorTipRow = {
  id: string;
  title: string;
  doctor_name: string;
  doctor_title: string;
  summary: string;
  content?: string;
  season: string;
  tags: string[];
  sort_order: number;
};

export type DoctorTipWithStats = DoctorTip & {
  sortOrder: number;
  likeCount: number;
  commentCount: number;
};

const LIST_COLUMNS =
  'id, title, doctor_name, doctor_title, summary, season, tags, sort_order';

const REMOTE_TIMEOUT_MS = 4000;

function withTimeout<T>(promise: PromiseLike<T>, ms = REMOTE_TIMEOUT_MS): Promise<T> {
  return Promise.race([
    Promise.resolve(promise),
    new Promise<T>((_, reject) => {
      window.setTimeout(() => reject(new Error('timeout')), ms);
    }),
  ]);
}

function rowToTip(row: DoctorTipRow, stats?: { likes: number; comments: number }): DoctorTipWithStats {
  const local = getDoctorTipById(row.id);
  return {
    id: row.id,
    title: row.title,
    doctorName: row.doctor_name,
    doctorTitle: row.doctor_title,
    summary: row.summary,
    content: row.content ?? local?.content ?? '',
    season: row.season,
    tags: Array.isArray(row.tags) ? row.tags : local?.tags ?? [],
    sortOrder: row.sort_order,
    likeCount: stats?.likes ?? 0,
    commentCount: stats?.comments ?? 0,
  };
}

/** 立即可用的本地列表（零网络延迟） */
export function getLocalDoctorTips(): DoctorTipWithStats[] {
  return DOCTOR_TIPS.map((t, i) => ({
    ...t,
    sortOrder: i,
    likeCount: 0,
    commentCount: 0,
  }));
}

async function attachStats(rows: DoctorTipRow[]): Promise<DoctorTipWithStats[]> {
  if (!supabase || rows.length === 0) {
    return rows.map((r) => rowToTip(r));
  }
  const ids = rows.map((r) => r.id);
  try {
    const [likesRes, commentsRes] = await Promise.all([
      supabase.from('doctor_tip_likes').select('tip_id').in('tip_id', ids),
      supabase.from('doctor_tip_comments').select('tip_id').in('tip_id', ids).is('parent_id', null),
    ]);
    const likeMap = new Map<string, number>();
    const commentMap = new Map<string, number>();
    for (const r of likesRes.data ?? []) {
      const id = (r as { tip_id: string }).tip_id;
      likeMap.set(id, (likeMap.get(id) ?? 0) + 1);
    }
    for (const r of commentsRes.data ?? []) {
      const id = (r as { tip_id: string }).tip_id;
      commentMap.set(id, (commentMap.get(id) ?? 0) + 1);
    }
    return rows.map((r) => rowToTip(r, { likes: likeMap.get(r.id) ?? 0, comments: commentMap.get(r.id) ?? 0 }));
  } catch {
    return rows.map((r) => rowToTip(r));
  }
}

function mergeRemoteList(rows: DoctorTipRow[]): DoctorTipWithStats[] {
  return rows.map((row) => {
    const local = getDoctorTipById(row.id);
    return rowToTip({
      ...row,
      content: local?.content,
      tags: Array.isArray(row.tags) && row.tags.length ? row.tags : (local?.tags ?? []),
    });
  });
}

/**
 * 列表：先返回本地，再尝试云端刷新（不拉正文 content，减少体积）
 */
export async function fetchDoctorTips(): Promise<{
  tips: DoctorTipWithStats[];
  usedLocal: boolean;
  error: string | null;
}> {
  const local = getLocalDoctorTips();

  if (!hasSupabaseConfig || !supabase) {
    return { tips: local, usedLocal: true, error: null };
  }

  try {
    const { data, error } = await withTimeout(
      supabase
        .from('doctor_tips')
        .select(LIST_COLUMNS)
        .eq('published', true)
        .order('sort_order', { ascending: true })
    );

    if (error || !data?.length) {
      return { tips: local, usedLocal: true, error: error?.message ?? null };
    }

    const merged = mergeRemoteList(data as DoctorTipRow[]);
    const withStats = await attachStats(data as DoctorTipRow[]);
    return { tips: withStats.length ? withStats : merged, usedLocal: false, error: null };
  } catch {
    return { tips: local, usedLocal: true, error: null };
  }
}

/** 详情：本地正文立即可用，云端只补统计与（若有）更新字段 */
export async function fetchDoctorTipById(id: string): Promise<{
  tip: DoctorTipWithStats | null;
  usedLocal: boolean;
  error: string | null;
}> {
  const local = getDoctorTipById(id);
  const localTip: DoctorTipWithStats | null = local
    ? { ...local, sortOrder: 0, likeCount: 0, commentCount: 0 }
    : null;

  if (!hasSupabaseConfig || !supabase) {
    return { tip: localTip, usedLocal: true, error: null };
  }

  try {
    const { data, error } = await withTimeout(
      supabase.from('doctor_tips').select('*').eq('id', id).maybeSingle()
    );

    if (error) {
      return { tip: localTip, usedLocal: true, error: error.message };
    }
    if (!data) {
      return { tip: localTip, usedLocal: true, error: null };
    }

    const [tip] = await attachStats([data as DoctorTipRow]);
    return { tip, usedLocal: false, error: null };
  } catch {
    return { tip: localTip, usedLocal: true, error: null };
  }
}

export async function fetchDoctorTipsByIds(ids: string[]): Promise<DoctorTipWithStats[]> {
  if (ids.length === 0) return [];

  const localFallback = DOCTOR_TIPS.filter((t) => ids.includes(t.id)).map((t, i) => ({
    ...t,
    sortOrder: i,
    likeCount: 0,
    commentCount: 0,
  }));

  if (!hasSupabaseConfig || !supabase) {
    return localFallback;
  }

  try {
    const { data } = await withTimeout(
      supabase.from('doctor_tips').select(LIST_COLUMNS).in('id', ids).order('sort_order')
    );
    if (!data?.length) return localFallback;
    return attachStats(data as DoctorTipRow[]);
  } catch {
    return localFallback;
  }
}
