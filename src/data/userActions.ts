import { supabase } from '../lib/supabaseClient';

type PracticeStatus = Record<string, boolean>;

const FAVORITES_KEY = 'gy:favorites';
const PRACTICE_PREFIX = 'gy:practice:';

function canUseStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function readJson<T>(key: string, fallback: T): T {
  if (!canUseStorage()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

function todayKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

type FavoriteItem = {
  entityType: string;
  entityId: string;
  title: string;
};

function readLocalFavorites(): FavoriteItem[] {
  return readJson<FavoriteItem[]>(FAVORITES_KEY, []);
}

function writeLocalFavorites(items: FavoriteItem[]) {
  writeJson(FAVORITES_KEY, items);
}

function upsertLocalFavorite(item: FavoriteItem, nextFavored: boolean) {
  const all = readLocalFavorites();
  const exists = all.some((x) => x.entityType === item.entityType && x.entityId === item.entityId);
  if (nextFavored && !exists) {
    all.push(item);
  }
  if (!nextFavored && exists) {
    const next = all.filter((x) => !(x.entityType === item.entityType && x.entityId === item.entityId));
    writeLocalFavorites(next);
    return;
  }
  writeLocalFavorites(all);
}

async function getCurrentUserId() {
  if (!supabase) return null;
  const { data } = await supabase.auth.getUser();
  return data.user?.id ?? null;
}

export async function isFavorited(entityType: string, entityId: string) {
  const localHit = readLocalFavorites().some(
    (x) => x.entityType === entityType && x.entityId === entityId
  );

  try {
    if (!supabase) return localHit;
    const userId = await getCurrentUserId();
    let query = supabase
      .from('favorites')
      .select('id')
      .eq('entity_type', entityType)
      .eq('entity_id', entityId)
      .limit(1);
    if (userId) query = query.eq('user_id', userId);
    const { data, error } = await query;
    if (error) return localHit;
    return Boolean(data && data.length > 0) || localHit;
  } catch {
    return localHit;
  }
}

export async function toggleFavorite(item: FavoriteItem, favored: boolean) {
  upsertLocalFavorite(item, favored);
  try {
    if (!supabase) return;
    const userId = await getCurrentUserId();
    if (!userId) return;

    if (favored) {
      await supabase.from('favorites').upsert(
        {
          user_id: userId,
          entity_type: item.entityType,
          entity_id: item.entityId,
          title: item.title,
        },
        { onConflict: 'user_id,entity_type,entity_id' }
      );
    } else {
      await supabase
        .from('favorites')
        .delete()
        .eq('user_id', userId)
        .eq('entity_type', item.entityType)
        .eq('entity_id', item.entityId);
    }
  } catch {
    // 保持本地结果，不阻塞 UI
  }
}

export function readPracticeStatus(dateStr = todayKey()): PracticeStatus {
  return readJson<PracticeStatus>(`${PRACTICE_PREFIX}${dateStr}`, {});
}

export async function setPracticeStatus(taskId: string, title: string, done: boolean, dateStr = todayKey()) {
  const next = {
    ...readPracticeStatus(dateStr),
    [taskId]: done,
  };
  writeJson(`${PRACTICE_PREFIX}${dateStr}`, next);

  try {
    if (!supabase) return;
    const userId = await getCurrentUserId();
    if (!userId) return;
    await supabase.from('practice_logs').upsert(
      {
        user_id: userId,
        task_id: taskId,
        task_title: title,
        done,
        log_date: dateStr,
      },
      { onConflict: 'user_id,task_id,log_date' }
    );
  } catch {
    // 本地已成功，不阻塞
  }
}

function countDoneFromStatus(status: PracticeStatus) {
  return Object.values(status).filter(Boolean).length;
}

export function buildPracticeHeatmap(days = 28) {
  const result: number[] = [];
  for (let i = days - 1; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = todayKey(d);
    const status = readPracticeStatus(key);
    result.push(countDoneFromStatus(status));
  }
  return result;
}

export function calcPracticeStreak() {
  let streak = 0;
  for (let i = 0; i < 365; i += 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = todayKey(d);
    const status = readPracticeStatus(key);
    if (countDoneFromStatus(status) > 0) {
      streak += 1;
    } else {
      break;
    }
  }
  return streak;
}

export async function getProfileStats() {
  const localFavorites = readLocalFavorites().length;
  const heatmap = buildPracticeHeatmap(28);
  const localDoneCount = heatmap.reduce((sum, n) => sum + n, 0);
  const localStreak = calcPracticeStreak();

  try {
    if (!supabase) {
      return {
        favoritesCount: localFavorites,
        doneCount: localDoneCount,
        streakDays: localStreak,
        heatmap,
      };
    }

    const userId = await getCurrentUserId();
    if (!userId) {
      return {
        favoritesCount: localFavorites,
        doneCount: localDoneCount,
        streakDays: localStreak,
        heatmap,
      };
    }

    const [favRes, logRes] = await Promise.all([
      supabase.from('favorites').select('*', { count: 'exact', head: true }).eq('user_id', userId),
      supabase.from('practice_logs').select('log_date,done').eq('user_id', userId).eq('done', true),
    ]);

    const favoritesCount = favRes.count ?? localFavorites;
    const logs = logRes.data ?? [];

    const doneByDay = new Map<string, number>();
    for (const row of logs as Array<{ log_date?: string }>) {
      const key = row.log_date ?? '';
      if (!key) continue;
      doneByDay.set(key, (doneByDay.get(key) ?? 0) + 1);
    }

    const remoteHeatmap: number[] = [];
    for (let i = 27; i >= 0; i -= 1) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = todayKey(d);
      remoteHeatmap.push(doneByDay.get(key) ?? 0);
    }

    return {
      favoritesCount,
      doneCount: remoteHeatmap.reduce((sum, n) => sum + n, 0),
      streakDays: localStreak,
      heatmap: remoteHeatmap.some((x) => x > 0) ? remoteHeatmap : heatmap,
    };
  } catch {
    return {
      favoritesCount: localFavorites,
      doneCount: localDoneCount,
      streakDays: localStreak,
      heatmap,
    };
  }
}

