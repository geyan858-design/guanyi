import { supabase } from '../lib/supabaseClient';
import { RECIPES_CATALOG, resolveRecipeImageUrl } from './recipesCatalog';
import { PRACTICE_TASKS } from './practiceCenter';
import { fetchPracticeCenter } from './practiceCenterLoad';
import { fetchMessagesFromCloud, getLocalMessages } from './messagesLoad';
import { fetchMedicineBox, getLocalMedicineBox } from './medicineBoxLoad';
import { getSolarTermIndexForDate } from './solarTerms';

export interface HerbItem {
  id: string;
  name: string;
  latin: string;
  tag: string;
  effect?: string;
  indication?: string;
  nature?: string;
  meridian?: string;
  caution?: string;
  highlights?: [string, string, string, string];
  img: string;
  /** 药柜大类，与 Supabase `herbs.category` 一致，如：解表药、清热药、补益药、理气药 */
  category?: string;
}

export interface RecipeItem {
  id: string;
  slug: string;
  name: string;
  tag: string;
  tags: string[];
  img: string;
  summary: string;
  description: string;
  ingredients: string[];
  steps: string[];
  durationMinutes: number;
  servings: string;
  nature: string;
}

export interface MessageItem {
  id: string;
  type: '养生提醒' | '系统通知' | '社区互动';
  title: string;
  time: string;
  content: string;
  linkPath?: string;
}

export interface PracticeTask {
  id: string;
  period: 'morning' | 'noon' | 'evening';
  title: string;
  subtitle?: string;
}

export interface MedicineItem {
  id: string;
  name: string;
  spec: string;
  tag: string;
  effect?: string;
  category: string;
  batchNo?: string;
  expiryLabel?: string;
  expiryStatus?: 'safe' | 'expiring' | 'expired';
  description?: string;
}

export const fallbackHerbs: HerbItem[] = [
  {
    id: 'herb-mahuang',
    name: '麻黄',
    latin: '麻黄（Ephedrae Herba）',
    tag: '发汗解表',
    category: '解表药',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwV2drnDhyDHKEzTaaAyrHIdp7tnXmirnKdP-uEUqTyYDpepHkd2JZ_iWUsA8kbJOrJcBvFGQQ8dkqnTHdEspf1AKQORShBpHNHazHRZZO0Y3APBC2LTit1Zu4fGAQ3Q8ygu7PPvMbo7CX3CB76eYJPddLnMKiCJC4QYh9-COmwOEfYAPFIZYlj79Gt1WYZYuboylWh5Wwp53JwUE3eqhPa24TmS-fUUPqPEXNkQa5Z5SFKFabJIFbmNsASMPOGrRyUNXwvles4Mmn',
  },
  {
    id: 'herb-renshen',
    name: '人参',
    latin: '人参（Ginseng Radix）',
    tag: '大补元气',
    category: '补益药',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwV2drnDhyDHKEzTaaAyrHIdp7tnXmirnKdP-uEUqTyYDpepHkd2JZ_iWUsA8kbJOrJcBvFGQQ8dkqnTHdEspf1AKQORShBpHNHazHRZZO0Y3APBC2LTit1Zu4fGAQ3Q8ygu7PPvMbo7CX3CB76eYJPddLnMKiCJC4QYh9-COmwOEfYAPFIZYlj79Gt1WYZYuboylWh5Wwp53JwUE3eqhPa24TmS-fUUPqPEXNkQa5Z5SFKFabJIFbmNsASMPOGrRyUNXwvles4Mmn',
  },
  {
    id: 'herb-gouqi',
    name: '枸杞子',
    latin: '枸杞子（Lycii Fructus）',
    tag: '滋补肝肾',
    category: '清热药',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAreqo9rcc_O780IgM258lh_ApJr38X-dGgC3JKbbh83H1HsV9fTScZ0ZhEXhtcRBXe6gPPzYUv5uoK-pLEaXf4CFkBDkAn1PJkMgEYzbudF40lKqs2yf_Jd3qLRC6rBnhgtsE4h1Q_C9Mw9RNdlg_IIv7f6kInulhS1SxjZei-7cS_MV-ZNNhkjN5GGEI5WPcD71yzuGXEary8yXjp4aN6CrNfDvqfW8XSE6i3THI2bnmejsNrKnxn3oLB-q168201mqAZ_F5VhlnK',
  },
  {
    id: 'herb-lingzhi',
    name: '灵芝',
    latin: '灵芝（Ganoderma）',
    tag: '补气安神',
    category: '补益药',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBap6z0A2zYAzN8RKrAYumgO5GXdRAVnh6Uzf5Qd5G9FofU5_VbVkbxqggwKKKbZ_gJhiMP8nfdf-QrjL7jtVpaBXXh5hsZjSt24JzN2O_v_DbQvu9vN9N0CS_kxWxxGwmVpjBZPjG_oo_8RBcKyfEvv4pmib3_2ZYboxdOtGNsjzhjnIfd08ogadX9W9MmhG0VB04CpnI1xcyB4xssxqfIjy6bLV5YuFW1OHqM8NOVHckYPv_QNRoHgQjvAOS7J5TUNWyB2l5w2Hn1',
  },
  {
    id: 'herb-danggui',
    name: '当归',
    latin: '当归（Angelicae Sinensis）',
    tag: '补血活血',
    category: '理气药',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2Y6nQnZ7F3x8ioCjB18-cAkwylNKmNYIcPiJCi47l5zGc5v0Va-_hrPe7KGEJPTZDP6Mtx7oTFH-rFP7NXu0aDWUiwTjnNSAw-RIgjBbNfohs8XysfOm8ZduBoxyq3zbYjTYv8HHEeQxnanQYwKfhlzKK2F36xYpyWm9dNIfsNHNxinVCYTUT6f5l_OHeblihc6Do9sWvkXN1S62LUqMsNPi8pc_Aj12jj0ORYj2hGNH7iOG5mOpWdRKCcSIoDKPj26nyeWLnPkq6',
  },
];

function catalogToRecipeItem(r: (typeof RECIPES_CATALOG)[number]): RecipeItem {
  return {
    id: r.id,
    slug: r.slug,
    name: r.name,
    tag: r.tag,
    tags: r.tags,
    img: r.img,
    summary: r.summary,
    description: r.description,
    ingredients: r.ingredients,
    steps: r.steps,
    durationMinutes: r.durationMinutes,
    servings: r.servings,
    nature: r.nature,
  };
}

export const fallbackRecipes: RecipeItem[] = RECIPES_CATALOG.map(catalogToRecipeItem);

export const fallbackMessages: MessageItem[] = getLocalMessages();

export const fallbackPracticeTasks: PracticeTask[] = PRACTICE_TASKS.map((t) => ({
  id: t.id,
  period: t.period,
  title: t.title,
  subtitle: t.subtitle,
}));

export const fallbackMedicineItems: MedicineItem[] = getLocalMedicineBox(
  getSolarTermIndexForDate()
).items;

const textOr = (value: unknown, fallback: string) =>
  typeof value === 'string' && value.trim().length > 0 ? value : fallback;

/** 兼容后台录入别名，统一到百科药柜 4 大类 */
const normalizeHerbCategory = (value: unknown): string | undefined => {
  if (typeof value !== 'string') return undefined;
  const normalized = value.trim();
  if (!normalized) return undefined;
  if (normalized === '解热药') return '解表药';
  return normalized;
};

/** 列表请求结果：携带错误信息与是否使用内置示例，供 UI 提示 */
export type ContentFetchResult<T> = {
  items: T;
  fetchError: string | null;
  usedFallback: boolean;
};

/** 列表页只拉轻量列；详情页再单独拉全文（含 indication 等） */
export const HERBS_LIST_COLUMNS = 'id,name,latin,latin_name,tag,effect,category,image_url,img,slug';

const HERB_LIST_CACHE_TTL_MS = 45_000;
let herbListCache: { result: ContentFetchResult<HerbItem[]>; expiresAt: number } | null = null;
let herbListInflight: Promise<ContentFetchResult<HerbItem[]>> | null = null;

/** 审核入库等操作后调用，使下次列表重新拉取 */
export function invalidateHerbsListCache() {
  herbListCache = null;
  herbListInflight = null;
}

function mapHerbs(data: any[]): HerbItem[] {
  return data.map((row: any, index) => {
    const category = normalizeHerbCategory(row.category);
    const rawHighlights = row.highlights;
    const highlights =
      Array.isArray(rawHighlights) && rawHighlights.length >= 4
        ? (rawHighlights.slice(0, 4).map((item) => String(item ?? '')) as [
            string,
            string,
            string,
            string,
          ])
        : undefined;
    return {
      id: String(row.id ?? row.slug ?? `herb-${index}`),
      name: textOr(row.name, '未命名草本'),
      latin: textOr(row.latin_name ?? row.latin, '暂无拉丁名'),
      tag: textOr(row.tag ?? row.effect ?? row.category, '暂无标签'),
      effect: textOr(row.effect ?? row.tag ?? row.category, '功效待补充'),
      indication: textOr(row.indication, ''),
      nature: textOr(row.nature, ''),
      meridian: textOr(row.meridian, ''),
      caution: textOr(row.caution, ''),
      highlights,
      img: textOr(row.image_url ?? row.img, fallbackHerbs[index % fallbackHerbs.length].img),
      category,
    };
  });
}

async function fetchHerbsFromNetwork(): Promise<ContentFetchResult<HerbItem[]>> {
  if (!supabase) {
    return { items: fallbackHerbs, fetchError: null, usedFallback: true };
  }
  const { data, error } = await supabase
    .from('herbs')
    .select(HERBS_LIST_COLUMNS)
    .order('created_at', { ascending: false })
    .limit(200);
  if (error) {
    return { items: fallbackHerbs, fetchError: error.message, usedFallback: true };
  }
  if (!data || data.length === 0) {
    return { items: fallbackHerbs, fetchError: null, usedFallback: true };
  }
  return { items: mapHerbs(data), fetchError: null, usedFallback: false };
}

/**
 * 本草列表：精简列 + 短期内存缓存 + 并发合并，减轻重复打开页面的等待。
 */
export async function fetchHerbs(options?: { force?: boolean }): Promise<ContentFetchResult<HerbItem[]>> {
  if (!options?.force && herbListCache && Date.now() < herbListCache.expiresAt) {
    return herbListCache.result;
  }
  if (!options?.force && herbListInflight) {
    return herbListInflight;
  }

  const run = fetchHerbsFromNetwork().then((result) => {
    if (!result.fetchError && !result.usedFallback) {
      herbListCache = { result, expiresAt: Date.now() + HERB_LIST_CACHE_TTL_MS };
    }
    return result;
  });

  herbListInflight = run.finally(() => {
    herbListInflight = null;
  });

  return herbListInflight;
}

export async function fetchRecipes(): Promise<ContentFetchResult<RecipeItem[]>> {
  if (!supabase) {
    return { items: fallbackRecipes, fetchError: null, usedFallback: true };
  }
  const { data, error } = await supabase
    .from('recipes')
    .select('*')
    .order('sort_order', { ascending: true })
    .limit(20);
  if (error) {
    return { items: fallbackRecipes, fetchError: error.message, usedFallback: true };
  }
  if (!data || data.length === 0) {
    return { items: fallbackRecipes, fetchError: null, usedFallback: true };
  }
  return {
    items: data.map((row: any, index) => {
      const slug = String(row.slug ?? row.id ?? `recipe-${index}`);
      const local = RECIPES_CATALOG.find((r) => r.slug === slug);
      const tags = Array.isArray(row.tags) ? row.tags : local?.tags ?? [textOr(row.tag, '食疗')];
      return {
        id: slug,
        slug,
        name: textOr(row.name ?? row.title, '未命名食谱'),
        tag: textOr(row.tag ?? row.category, tags[0] ?? '食疗'),
        tags,
        img: resolveRecipeImageUrl(slug, row.image_url ?? row.img),
        summary: textOr(row.summary, local?.summary ?? ''),
        description: textOr(row.description, local?.description ?? ''),
        ingredients: Array.isArray(row.ingredients) ? row.ingredients : (local?.ingredients ?? []),
        steps: Array.isArray(row.steps) ? row.steps : (local?.steps ?? []),
        durationMinutes: Number(row.duration_minutes ?? local?.durationMinutes ?? 30),
        servings: textOr(row.servings, local?.servings ?? '2 人份'),
        nature: textOr(row.nature, local?.nature ?? '性平'),
      };
    }),
    fetchError: null,
    usedFallback: false,
  };
}

export async function fetchMessages(): Promise<ContentFetchResult<MessageItem[]>> {
  const res = await fetchMessagesFromCloud();
  return {
    items: res.items as MessageItem[],
    fetchError: res.fetchError,
    usedFallback: res.usedFallback,
  };
}

export async function fetchPracticeTasks(): Promise<ContentFetchResult<PracticeTask[]>> {
  const res = await fetchPracticeCenter(getSolarTermIndexForDate());
  return {
    items: res.data.tasks.map((t) => ({
      id: t.id,
      period: t.period,
      title: t.title,
      subtitle: t.subtitle,
    })),
    fetchError: res.fetchError,
    usedFallback: res.usedFallback,
  };
}

export async function fetchMedicineItems(): Promise<ContentFetchResult<MedicineItem[]>> {
  const res = await fetchMedicineBox(getSolarTermIndexForDate());
  return {
    items: res.data.items,
    fetchError: res.fetchError,
    usedFallback: res.usedFallback,
  };
}

/** 本草详情：按 id（uuid）或 slug 拉取单行，失败时回退到内置列表中的同名项 */
export type HerbDetailResult = {
  herb: HerbItem;
  fetchError: string | null;
  usedFallback: boolean;
};

function pickFallbackHerb(herbId: string | undefined): HerbItem {
  if (!herbId?.trim()) return fallbackHerbs[0];
  const hit = fallbackHerbs.find((h) => h.id === herbId.trim());
  return hit ?? fallbackHerbs[0];
}

export async function fetchHerbDetail(herbId: string | null | undefined): Promise<HerbDetailResult> {
  const wanted = herbId?.trim() ?? '';
  if (!wanted) {
    return { herb: fallbackHerbs[0], fetchError: null, usedFallback: true };
  }
  const localDefault = pickFallbackHerb(wanted);

  if (!supabase) {
    return { herb: localDefault, fetchError: null, usedFallback: true };
  }

  const bySlug = await supabase.from('herbs').select('*').eq('slug', wanted).maybeSingle();
  if (!bySlug.error && bySlug.data) {
    return { herb: mapHerbs([bySlug.data])[0], fetchError: null, usedFallback: false };
  }
  const byId = await supabase.from('herbs').select('*').eq('id', wanted).maybeSingle();
  if (!byId.error && byId.data) {
    return { herb: mapHerbs([byId.data])[0], fetchError: null, usedFallback: false };
  }
  if (bySlug.error) {
    return { herb: localDefault, fetchError: bySlug.error.message, usedFallback: true };
  }
  if (byId.error) {
    return { herb: localDefault, fetchError: byId.error.message, usedFallback: true };
  }

  const list = await fetchHerbs();
  if (!list.usedFallback && wanted) {
    const hit = list.items.find((h) => h.id === wanted);
    if (hit) return { herb: hit, fetchError: null, usedFallback: false };
  }

  return { herb: localDefault, fetchError: null, usedFallback: true };
}

