import { supabase, hasSupabaseConfig } from '../lib/supabaseClient';
import {
  getMedicineAlerts,
  getMedicineById,
  getSeasonalTipForTerm,
  MEDICINE_CATALOG,
  MEDICINE_SEASONAL_TIPS,
  type MedicineCatalogItem,
  type MedicineCategory,
  type MedicineExpiryStatus,
  type MedicineSeasonalTip,
} from './medicineBoxCatalog';
import { readCustomMedicines } from './medicineBoxCustom';

export type MedicineItem = {
  id: string;
  name: string;
  spec: string;
  tag: string;
  effect: string;
  category: MedicineCategory;
  batchNo?: string;
  expiryLabel?: string;
  expiryStatus: MedicineExpiryStatus;
  description?: string;
  isCustom?: boolean;
};

export type MedicineAlert = {
  id: string;
  name: string;
  batchNo?: string;
  expiryLabel: string;
  expiryStatus: 'expired' | 'expiring';
};

export type MedicineBoxData = {
  items: MedicineItem[];
  alerts: MedicineAlert[];
  seasonalTip: MedicineSeasonalTip | null;
  safeCount: number;
};

type MedicineRow = {
  slug: string;
  name: string;
  spec: string | null;
  specification: string | null;
  tag: string | null;
  effect: string | null;
  category: string | null;
  batch_no: string | null;
  expiry_label: string | null;
  expiry_status: string | null;
  description: string | null;
  sort_order: number;
  published: boolean;
};

type SeasonalRow = {
  id: string;
  solar_term_index: number;
  badge: string;
  title: string;
  summary: string;
  image_url: string | null;
  link_path: string | null;
  sort_order: number;
  published: boolean;
};

const REMOTE_TIMEOUT_MS = 4000;

function withTimeout<T>(promise: PromiseLike<T>, ms = REMOTE_TIMEOUT_MS): Promise<T> {
  return Promise.race([
    Promise.resolve(promise),
    new Promise<T>((_, reject) => {
      window.setTimeout(() => reject(new Error('timeout')), ms);
    }),
  ]);
}

function catalogToItem(m: MedicineCatalogItem): MedicineItem {
  return {
    id: m.id,
    name: m.name,
    spec: m.spec,
    tag: m.tag,
    effect: m.effect,
    category: m.category,
    batchNo: m.batchNo,
    expiryLabel: m.expiryLabel,
    expiryStatus: m.expiryStatus,
    description: m.description,
  };
}

function rowToItem(row: MedicineRow): MedicineItem {
  const local = getMedicineById(row.slug);
  const status = (row.expiry_status as MedicineExpiryStatus) ?? local?.expiryStatus ?? 'safe';
  return {
    id: row.slug,
    name: row.name,
    spec: row.spec ?? row.specification ?? local?.spec ?? '',
    tag: row.tag ?? local?.tag ?? '常备',
    effect: row.effect ?? local?.effect ?? '',
    category: (row.category as MedicineCategory) ?? local?.category ?? '内服',
    batchNo: row.batch_no ?? local?.batchNo,
    expiryLabel: row.expiry_label ?? local?.expiryLabel,
    expiryStatus: status,
    description: row.description ?? local?.description,
  };
}

function rowToSeasonal(row: SeasonalRow): MedicineSeasonalTip {
  const local = MEDICINE_SEASONAL_TIPS.find((t) => t.id === row.id);
  return {
    id: row.id,
    solarTermIndex: row.solar_term_index,
    badge: row.badge,
    title: row.title,
    summary: row.summary,
    linkPath: row.link_path ?? local?.linkPath ?? '/encyclopedia',
    sortOrder: row.sort_order,
  };
}

function buildBoxData(items: MedicineItem[], seasonalTip: MedicineSeasonalTip | null): MedicineBoxData {
  const forAlerts: MedicineCatalogItem[] = items.map((i) => ({
    id: i.id,
    name: i.name,
    spec: i.spec,
    tag: i.tag,
    effect: i.effect,
    category: i.category,
    batchNo: i.batchNo,
    expiryLabel: i.expiryLabel,
    expiryStatus: i.expiryStatus,
    description: i.description,
    sortOrder: 0,
  }));
  const alerts = getMedicineAlerts(forAlerts).map((m) => ({
    id: m.id,
    name: m.name,
    batchNo: m.batchNo,
    expiryLabel: m.expiryLabel ?? (m.expiryStatus === 'expired' ? '已过期' : '即将过期'),
    expiryStatus: m.expiryStatus as 'expired' | 'expiring',
  }));
  const safeCount = items.filter((m) => m.expiryStatus === 'safe').length;
  return { items, alerts, seasonalTip, safeCount };
}

function mergeCustomItems(items: MedicineItem[]): MedicineItem[] {
  return [...items, ...readCustomMedicines()];
}

export function rebuildBoxWithCustom(data: MedicineBoxData): MedicineBoxData {
  const base = data.items.filter((i) => !i.isCustom);
  return buildBoxData(mergeCustomItems(base), data.seasonalTip);
}

export function getLocalMedicineBox(solarTermIndex: number): MedicineBoxData {
  const catalogItems = [...MEDICINE_CATALOG].sort((a, b) => a.sortOrder - b.sortOrder).map(catalogToItem);
  return buildBoxData(mergeCustomItems(catalogItems), getSeasonalTipForTerm(solarTermIndex) ?? null);
}

export async function fetchMedicineBox(solarTermIndex: number): Promise<{
  data: MedicineBoxData;
  fetchError: string | null;
  usedFallback: boolean;
}> {
  const local = getLocalMedicineBox(solarTermIndex);
  if (!hasSupabaseConfig || !supabase) {
    return { data: local, fetchError: null, usedFallback: true };
  }

  try {
    const [itemsRes, tipsRes] = await Promise.all([
      withTimeout(
        supabase
          .from('medicine_items')
          .select(
            'slug, name, spec, specification, tag, effect, category, batch_no, expiry_label, expiry_status, description, sort_order, published'
          )
          .eq('published', true)
          .order('sort_order')
          .limit(50)
      ),
      withTimeout(
        supabase.from('medicine_box_tips').select('*').eq('published', true).order('sort_order')
      ),
    ]);

    if (itemsRes.error) {
      return { data: local, fetchError: itemsRes.error.message, usedFallback: true };
    }

    let items = local.items.filter((i) => !i.isCustom);
    const rows = (itemsRes.data ?? []) as MedicineRow[];
    const withSlug = rows.filter((r) => r.slug);
    if (withSlug.length) {
      items = withSlug.map(rowToItem);
    }

    let seasonalTip = getSeasonalTipForTerm(solarTermIndex) ?? null;
    if (!tipsRes.error && tipsRes.data?.length) {
      const tips = (tipsRes.data as SeasonalRow[]).map(rowToSeasonal);
      seasonalTip =
        tips.find((t) => t.solarTermIndex === solarTermIndex) ??
        tips.reduce((best, tip) => {
          if (!best) return tip;
          const dBest = Math.abs(best.solarTermIndex - solarTermIndex);
          const dTip = Math.abs(tip.solarTermIndex - solarTermIndex);
          return dTip < dBest ? tip : best;
        }, tips[0]);
    }

    return {
      data: buildBoxData(mergeCustomItems(items), seasonalTip),
      fetchError: tipsRes.error?.message ?? null,
      usedFallback: !withSlug.length,
    };
  } catch {
    return { data: local, fetchError: null, usedFallback: true };
  }
}
