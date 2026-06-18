import { supabase, hasSupabaseConfig } from '../lib/supabaseClient';
import {
  getSeasonalSpecialForTerm,
  groupPracticeBlocks,
  PRACTICE_SEASONAL_SPECIALS,
  PRACTICE_TASKS,
  type PracticeBlock,
  type PracticeSeasonalSpecial,
  type PracticeTaskDef,
} from './practiceCenter';

export type PracticeTaskRow = {
  slug: string;
  block_key: string;
  block_title: string;
  hour_label: string;
  hour_range: string;
  period: string;
  title: string;
  subtitle: string | null;
  hint: string | null;
  description: string | null;
  sort_order: number;
  published: boolean;
};

export type PracticeSeasonalRow = {
  id: string;
  solar_term_index: number;
  badge: string;
  title: string;
  summary: string;
  steps: string[];
  action_label: string;
  duration_minutes: number | null;
  sort_order: number;
  published: boolean;
};

export type PracticeCenterData = {
  tasks: PracticeTaskDef[];
  blocks: PracticeBlock[];
  seasonalSpecial: PracticeSeasonalSpecial | null;
};

function rowToTask(row: PracticeTaskRow): PracticeTaskDef {
  const local = PRACTICE_TASKS.find((t) => t.id === row.slug);
  return {
    id: row.slug,
    blockKey: row.block_key,
    blockTitle: row.block_title,
    hourLabel: row.hour_label,
    hourRange: row.hour_range,
    period: (row.period as PracticeTaskDef['period']) ?? local?.period ?? 'morning',
    title: row.title,
    subtitle: row.subtitle ?? local?.subtitle,
    hint: row.hint ?? local?.hint,
    description: row.description ?? local?.description,
    sortOrder: row.sort_order,
  };
}

function rowToSeasonal(row: PracticeSeasonalRow): PracticeSeasonalSpecial {
  const local = PRACTICE_SEASONAL_SPECIALS.find((s) => s.id === row.id);
  return {
    id: row.id,
    solarTermIndex: row.solar_term_index,
    badge: row.badge,
    title: row.title,
    summary: row.summary,
    steps: Array.isArray(row.steps) ? row.steps : (local?.steps ?? []),
    actionLabel: row.action_label,
    durationMinutes: row.duration_minutes ?? local?.durationMinutes,
    sortOrder: row.sort_order,
  };
}

export function getLocalPracticeCenter(solarTermIndex: number): PracticeCenterData {
  const tasks = [...PRACTICE_TASKS].sort((a, b) => a.sortOrder - b.sortOrder);
  return {
    tasks,
    blocks: groupPracticeBlocks(tasks),
    seasonalSpecial: getSeasonalSpecialForTerm(solarTermIndex) ?? null,
  };
}

export async function fetchPracticeCenter(solarTermIndex: number): Promise<{
  data: PracticeCenterData;
  fetchError: string | null;
  usedFallback: boolean;
}> {
  const local = getLocalPracticeCenter(solarTermIndex);
  if (!hasSupabaseConfig || !supabase) {
    return { data: local, fetchError: null, usedFallback: true };
  }

  try {
    const [tasksRes, seasonalRes] = await Promise.all([
      supabase.from('practice_tasks').select('*').eq('published', true).order('sort_order'),
      supabase.from('practice_seasonal_specials').select('*').eq('published', true).order('sort_order'),
    ]);

    if (tasksRes.error) {
      return { data: local, fetchError: tasksRes.error.message, usedFallback: true };
    }

    let tasks = local.tasks;
    if (tasksRes.data?.length) {
      tasks = (tasksRes.data as PracticeTaskRow[]).map(rowToTask);
    }

    let seasonalSpecial = getSeasonalSpecialForTerm(solarTermIndex) ?? null;
    if (!seasonalRes.error && seasonalRes.data?.length) {
      const specials = (seasonalRes.data as PracticeSeasonalRow[]).map(rowToSeasonal);
      seasonalSpecial =
        specials.find((s) => s.solarTermIndex === solarTermIndex) ??
        seasonalSpecial;
    }

    return {
      data: {
        tasks,
        blocks: groupPracticeBlocks(tasks),
        seasonalSpecial,
      },
      fetchError: seasonalRes.error?.message ?? null,
      usedFallback: !tasksRes.data?.length,
    };
  } catch {
    return { data: local, fetchError: null, usedFallback: true };
  }
}
