import { supabase, hasSupabaseConfig } from '../lib/supabaseClient';
import {
  FEATURED_ARTICLES,
  getArchivedFeatured,
  getFeaturedById,
  getTodayFeatured,
  type FeaturedArticle,
} from './featuredArticles';

export type FeaturedArticleRow = {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  content: string;
  category: string;
  author_name: string;
  author_title: string;
  read_minutes: number;
  cover_url: string | null;
  is_today: boolean;
  sort_order: number;
  published_at: string | null;
};

function rowToArticle(row: FeaturedArticleRow): FeaturedArticle {
  const local = getFeaturedById(row.id);
  return {
    id: row.id,
    title: row.title,
    subtitle: row.subtitle,
    summary: row.summary,
    content: row.content || local?.content || '',
    category: row.category,
    authorName: row.author_name,
    authorTitle: row.author_title,
    readMinutes: row.read_minutes,
    coverUrl: row.cover_url ?? local?.coverUrl ?? '',
    isToday: row.is_today,
    sortOrder: row.sort_order,
    publishedAt: row.published_at ?? local?.publishedAt ?? '',
  };
}

export function getLocalTodayFeatured(): FeaturedArticle {
  return getTodayFeatured();
}

export function getLocalArchivedFeatured(): FeaturedArticle[] {
  return getArchivedFeatured();
}

export async function fetchTodayFeatured(): Promise<FeaturedArticle> {
  const local = getTodayFeatured();
  if (!hasSupabaseConfig || !supabase) return local;

  try {
    const { data } = await supabase
      .from('featured_articles')
      .select('*')
      .eq('is_today', true)
      .order('sort_order')
      .limit(1)
      .maybeSingle();
    if (data) return rowToArticle(data as FeaturedArticleRow);
    const { data: fallback } = await supabase
      .from('featured_articles')
      .select('*')
      .order('sort_order')
      .limit(1)
      .maybeSingle();
    if (fallback) return rowToArticle(fallback as FeaturedArticleRow);
  } catch {
    /* use local */
  }
  return local;
}

export async function fetchArchivedFeatured(): Promise<FeaturedArticle[]> {
  const local = getArchivedFeatured();
  if (!hasSupabaseConfig || !supabase) return local;

  try {
    const { data } = await supabase
      .from('featured_articles')
      .select('*')
      .eq('is_today', false)
      .order('sort_order');
    if (data?.length) return (data as FeaturedArticleRow[]).map(rowToArticle);
  } catch {
    /* use local */
  }
  return local;
}

export async function fetchFeaturedById(id: string): Promise<FeaturedArticle | null> {
  const local = getFeaturedById(id);
  if (!hasSupabaseConfig || !supabase) return local ?? null;

  try {
    const { data } = await supabase.from('featured_articles').select('*').eq('id', id).maybeSingle();
    if (data) return rowToArticle(data as FeaturedArticleRow);
  } catch {
    /* use local */
  }
  return local ?? null;
}

export async function fetchAllFeatured(): Promise<FeaturedArticle[]> {
  const local = FEATURED_ARTICLES;
  if (!hasSupabaseConfig || !supabase) return local;

  try {
    const { data } = await supabase.from('featured_articles').select('*').order('sort_order');
    if (data?.length) return (data as FeaturedArticleRow[]).map(rowToArticle);
  } catch {
    /* use local */
  }
  return local;
}
