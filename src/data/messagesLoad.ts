import { supabase, hasSupabaseConfig } from '../lib/supabaseClient';
import { getMessageById, MESSAGES_CATALOG, type MessageCatalogItem, type MessageType } from './messagesCatalog';

export type MessageItem = {
  id: string;
  type: MessageType;
  title: string;
  time: string;
  content: string;
  linkPath?: string;
};

export type MessageRow = {
  slug: string;
  type: string;
  title: string;
  time_label: string | null;
  time: string | null;
  content: string | null;
  description: string | null;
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

function catalogToItem(m: MessageCatalogItem): MessageItem {
  return {
    id: m.id,
    type: m.type,
    title: m.title,
    time: m.timeLabel,
    content: m.content,
    linkPath: m.linkPath,
  };
}

function rowToItem(row: MessageRow): MessageItem {
  const local = getMessageById(row.slug);
  return {
    id: row.slug,
    type: (row.type as MessageType) ?? local?.type ?? '系统通知',
    title: row.title || local?.title || '消息通知',
    time: row.time_label ?? row.time ?? local?.timeLabel ?? '刚刚',
    content: row.content ?? row.description ?? local?.content ?? '',
    linkPath: row.link_path ?? local?.linkPath,
  };
}

export function getLocalMessages(): MessageItem[] {
  return [...MESSAGES_CATALOG]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map(catalogToItem);
}

export async function fetchMessagesFromCloud(): Promise<{
  items: MessageItem[];
  fetchError: string | null;
  usedFallback: boolean;
}> {
  const local = getLocalMessages();
  if (!hasSupabaseConfig || !supabase) {
    return { items: local, fetchError: null, usedFallback: true };
  }

  try {
    const { data, error } = await withTimeout(
      supabase
        .from('messages')
        .select('slug, type, title, time_label, time, content, description, link_path, sort_order, published')
        .eq('published', true)
        .order('sort_order')
        .limit(50)
    );

    if (error) {
      return { items: local, fetchError: error.message, usedFallback: true };
    }

    const rows = (data ?? []) as MessageRow[];
    const withSlug = rows.filter((r) => r.slug);
    if (!withSlug.length) {
      return { items: local, fetchError: null, usedFallback: true };
    }

    return {
      items: withSlug.map(rowToItem),
      fetchError: null,
      usedFallback: false,
    };
  } catch {
    return { items: local, fetchError: null, usedFallback: true };
  }
}
