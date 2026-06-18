import { readAppSettings } from './appSettings';
import { CLASSIC_FORMULAS } from './classicFormulas';
import { fallbackHerbs, fetchHerbs, type HerbItem } from './content';
import { DOCTOR_TIPS } from './doctorTips';
import { fetchDoctorTips } from './doctorTipsLoad';
import { FEATURED_ARTICLES } from './featuredArticles';
import { MEDICINE_CATALOG } from './medicineBoxCatalog';
import { readCustomMedicines } from './medicineBoxCustom';
import { MERIDIAN_ORGANS } from './meridianOrgans';
import { MESSAGES_CATALOG } from './messagesCatalog';
import { PRACTICE_TASKS, PRACTICE_SEASONAL_SPECIALS } from './practiceCenter';
import { RECIPES_CATALOG } from './recipesCatalog';
import { SOLAR_TERMS_ORDER } from './solarTerms';
import { fetchClassicFormulas } from './classicFormulasLoad';

export type SearchResultKind =
  | 'herb'
  | 'recipe'
  | 'article'
  | 'formula'
  | 'doctor-tip'
  | 'message'
  | 'medicine'
  | 'solar-term'
  | 'meridian'
  | 'practice';

export type SearchResult = {
  id: string;
  kind: SearchResultKind;
  title: string;
  subtitle: string;
  path: string;
  /** 用于匹配与排序 */
  haystack: string;
  score?: number;
};

export const SEARCH_KIND_LABEL: Record<SearchResultKind, string> = {
  herb: '本草',
  recipe: '膳食',
  article: '精选',
  formula: '方剂',
  'doctor-tip': '妙招',
  message: '消息',
  medicine: '药箱',
  'solar-term': '节气',
  meridian: '经络',
  practice: '实践',
};

const HISTORY_KEY = 'gy:search-history';
const HISTORY_MAX = 12;

export const HOT_SEARCH_TAGS = [
  '人参',
  '四君子汤',
  '足三里',
  '枸杞',
  '春季祛湿',
  '经络调理',
  '惊蛰养生',
  '逍遥散',
];

function canUseStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function normalizeQuery(q: string) {
  return q.trim().toLowerCase();
}

function herbToResult(h: HerbItem): SearchResult {
  return {
    id: h.id,
    kind: 'herb',
    title: h.name,
    subtitle: [h.tag, h.category, h.latin].filter(Boolean).join(' · '),
    path: `/herb-detail?id=${encodeURIComponent(h.id)}`,
    haystack: [h.name, h.latin, h.tag, h.effect, h.indication, h.category, h.nature, h.meridian]
      .filter(Boolean)
      .join(' '),
  };
}

function buildLocalIndex(): SearchResult[] {
  const items: SearchResult[] = [];

  for (const h of fallbackHerbs) items.push(herbToResult(h));

  for (const r of RECIPES_CATALOG) {
    items.push({
      id: r.id,
      kind: 'recipe',
      title: r.name,
      subtitle: [r.tag, r.nature, ...r.tags].join(' · '),
      path: `/recipes/${encodeURIComponent(r.slug)}`,
      haystack: [r.name, r.summary, r.description, r.tag, ...r.tags, ...r.ingredients].join(' '),
    });
  }

  for (const a of FEATURED_ARTICLES) {
    items.push({
      id: a.id,
      kind: 'article',
      title: a.title,
      subtitle: [a.category, a.subtitle].filter(Boolean).join(' · '),
      path: `/featured/${encodeURIComponent(a.id)}`,
      haystack: [a.title, a.subtitle, a.summary, a.category, a.content].join(' '),
    });
  }

  for (const f of CLASSIC_FORMULAS) {
    items.push({
      id: f.id,
      kind: 'formula',
      title: f.name,
      subtitle: [f.source, f.category, f.subtitle].filter(Boolean).join(' · '),
      path: `/formula?id=${encodeURIComponent(f.id)}`,
      haystack: [
        f.name,
        f.subtitle,
        f.category,
        f.indication,
        f.composition,
        ...f.herbs.map((x) => x.name),
        ...f.cautions,
      ].join(' '),
    });
  }

  for (const t of DOCTOR_TIPS) {
    items.push({
      id: t.id,
      kind: 'doctor-tip',
      title: t.title,
      subtitle: `${t.doctorName} · ${t.season}`,
      path: `/doctor-tips/${encodeURIComponent(t.id)}`,
      haystack: [t.title, t.summary, t.content, t.doctorName, ...t.tags].join(' '),
    });
  }

  for (const m of MESSAGES_CATALOG) {
    items.push({
      id: m.id,
      kind: 'message',
      title: m.title,
      subtitle: m.type,
      path: m.linkPath ?? '/messages',
      haystack: [m.title, m.content, m.type].join(' '),
    });
  }

  for (const med of [...MEDICINE_CATALOG, ...readCustomMedicines()]) {
    items.push({
      id: med.id,
      kind: 'medicine',
      title: med.name,
      subtitle: [med.tag, med.spec, med.effect].filter(Boolean).join(' · '),
      path: '/medicine-box',
      haystack: [med.name, med.spec, med.tag, med.effect, med.description, med.category].filter(Boolean).join(' '),
    });
  }

  for (const s of SOLAR_TERMS_ORDER) {
    items.push({
      id: `solar-${s.index}`,
      kind: 'solar-term',
      title: s.name,
      subtitle: s.meaning,
      path: '/discovery',
      haystack: [s.name, s.meaning, s.phenology, s.wellness, ...s.tips].join(' '),
    });
  }

  for (const o of MERIDIAN_ORGANS) {
    items.push({
      id: o.id,
      kind: 'meridian',
      title: o.name,
      subtitle: o.meridian,
      path: '/meridian',
      haystack: [o.name, o.meridian, o.pathway, o.pairing, o.commonCare].join(' '),
    });
  }

  for (const t of PRACTICE_TASKS) {
    items.push({
      id: t.id,
      kind: 'practice',
      title: t.title,
      subtitle: [t.blockTitle, t.subtitle].filter(Boolean).join(' · '),
      path: '/practice',
      haystack: [t.title, t.subtitle, t.blockTitle, t.hint, t.description].filter(Boolean).join(' '),
    });
  }

  for (const s of PRACTICE_SEASONAL_SPECIALS) {
    items.push({
      id: s.id,
      kind: 'practice',
      title: s.title,
      subtitle: s.badge,
      path: '/practice',
      haystack: [s.title, s.summary, s.badge, ...s.steps].join(' '),
    });
  }

  return items;
}

let cachedIndex: SearchResult[] | null = null;
let indexExpiresAt = 0;
const INDEX_TTL_MS = 5 * 60 * 1000;

export function getSearchIndex(): SearchResult[] {
  if (cachedIndex && Date.now() < indexExpiresAt) return cachedIndex;
  cachedIndex = buildLocalIndex();
  indexExpiresAt = Date.now() + INDEX_TTL_MS;
  return cachedIndex;
}

export async function refreshSearchIndex(): Promise<SearchResult[]> {
  const base = buildLocalIndex();
  const byKey = new Map(base.map((x) => [`${x.kind}:${x.id}`, x]));

  try {
    const [herbsRes, formulasRes, tipsRes] = await Promise.all([
      fetchHerbs(),
      fetchClassicFormulas(),
      fetchDoctorTips(),
    ]);

    for (const h of herbsRes.items) {
      byKey.set(`herb:${h.id}`, herbToResult(h));
    }
    for (const f of formulasRes.formulas) {
      byKey.set(`formula:${f.id}`, {
        id: f.id,
        kind: 'formula',
        title: f.name,
        subtitle: [f.source, f.category, f.subtitle].filter(Boolean).join(' · '),
        path: `/formula?id=${encodeURIComponent(f.id)}`,
        haystack: [
          f.name,
          f.subtitle,
          f.category,
          f.indication,
          f.composition,
          ...f.herbs.map((x) => x.name),
        ].join(' '),
      });
    }
    for (const t of tipsRes.tips) {
      byKey.set(`doctor-tip:${t.id}`, {
        id: t.id,
        kind: 'doctor-tip',
        title: t.title,
        subtitle: `${t.doctorName} · ${t.season}`,
        path: `/doctor-tips/${encodeURIComponent(t.id)}`,
        haystack: [t.title, t.summary, t.content, t.doctorName, ...t.tags].join(' '),
      });
    }
  } catch {
    // 保留本地索引
  }

  cachedIndex = Array.from(byKey.values());
  indexExpiresAt = Date.now() + INDEX_TTL_MS;
  return cachedIndex;
}

function scoreItem(item: SearchResult, query: string): number {
  const q = normalizeQuery(query);
  if (!q) return 0;
  const title = item.title.toLowerCase();
  const hay = item.haystack.toLowerCase();

  if (title === q) return 100;
  if (title.startsWith(q)) return 80;
  if (title.includes(q)) return 60;
  if (hay.includes(q)) return 40;

  const tokens = q.split(/\s+/).filter(Boolean);
  if (tokens.length > 1) {
    const allHit = tokens.every((t) => hay.includes(t) || title.includes(t));
    if (allHit) return 35;
  }
  return 0;
}

export function searchLocal(query: string, limit = 50): SearchResult[] {
  const q = query.trim();
  if (!q) return [];
  const index = getSearchIndex();
  return index
    .map((item) => ({ ...item, score: scoreItem(item, q) }))
    .filter((item) => (item.score ?? 0) > 0)
    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0) || a.title.localeCompare(b.title, 'zh-CN'))
    .slice(0, limit);
}

export function readSearchHistory(): string[] {
  if (!canUseStorage()) return [];
  if (!readAppSettings().privacy.saveSearchHistory) return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    const parsed = raw ? (JSON.parse(raw) as string[]) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string' && x.trim()) : [];
  } catch {
    return [];
  }
}

export function addSearchHistory(query: string) {
  const q = query.trim();
  if (!q || !canUseStorage()) return;
  if (!readAppSettings().privacy.saveSearchHistory) return;
  const prev = readSearchHistory().filter((x) => x !== q);
  const next = [q, ...prev].slice(0, HISTORY_MAX);
  window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
}

export function removeSearchHistoryItem(query: string) {
  if (!canUseStorage()) return;
  const next = readSearchHistory().filter((x) => x !== query);
  window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
}

export function clearSearchHistory() {
  if (!canUseStorage()) return;
  window.localStorage.removeItem(HISTORY_KEY);
}

export function groupResultsByKind(results: SearchResult[]): Partial<Record<SearchResultKind, SearchResult[]>> {
  const groups: Partial<Record<SearchResultKind, SearchResult[]>> = {};
  for (const r of results) {
    if (!groups[r.kind]) groups[r.kind] = [];
    groups[r.kind]!.push(r);
  }
  return groups;
}

export const SEARCH_KIND_ORDER: SearchResultKind[] = [
  'herb',
  'formula',
  'recipe',
  'article',
  'doctor-tip',
  'meridian',
  'solar-term',
  'practice',
  'medicine',
  'message',
];
