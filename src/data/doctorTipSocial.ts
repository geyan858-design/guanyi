import { supabase } from '../lib/supabaseClient';
import { isFavorited, toggleFavorite } from './userActions';

export type TipComment = {
  id: string;
  tipId: string;
  userId: string;
  parentId: string | null;
  content: string;
  createdAt: string;
  authorLabel: string;
  likeCount: number;
  likedByMe: boolean;
  replies: TipComment[];
};

type CommentRow = {
  id: string;
  tip_id: string;
  user_id: string;
  parent_id: string | null;
  content: string;
  created_at: string;
};

async function getCurrentUserId() {
  if (!supabase) return null;
  const { data } = await supabase.auth.getUser();
  return data.user?.id ?? null;
}

function authorLabel(userId: string) {
  return `观颐用户${userId.slice(0, 6)}`;
}

export async function isTipLiked(tipId: string): Promise<boolean> {
  const userId = await getCurrentUserId();
  if (!userId || !supabase) return false;
  const { data } = await supabase
    .from('doctor_tip_likes')
    .select('tip_id')
    .eq('user_id', userId)
    .eq('tip_id', tipId)
    .maybeSingle();
  return Boolean(data);
}

export async function toggleTipLike(tipId: string, liked: boolean): Promise<{ ok: boolean; error?: string }> {
  const userId = await getCurrentUserId();
  if (!userId) return { ok: false, error: '请先登录后再点赞' };
  if (!supabase) return { ok: false, error: '未配置 Supabase' };
  if (liked) {
    const { error } = await supabase.from('doctor_tip_likes').insert({ user_id: userId, tip_id: tipId });
    if (error && !error.message.includes('duplicate')) return { ok: false, error: error.message };
  } else {
    const { error } = await supabase.from('doctor_tip_likes').delete().eq('user_id', userId).eq('tip_id', tipId);
    if (error) return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function isTipFavorited(tipId: string) {
  return isFavorited('doctor_tip', tipId);
}

export async function toggleTipFavorite(tipId: string, title: string, favored: boolean) {
  return toggleFavorite({ entityType: 'doctor_tip', entityId: tipId, title }, favored);
}

export async function fetchTipComments(tipId: string): Promise<TipComment[]> {
  if (!supabase) return [];
  const userId = await getCurrentUserId();
  const { data: rows, error } = await supabase
    .from('doctor_tip_comments')
    .select('id, tip_id, user_id, parent_id, content, created_at')
    .eq('tip_id', tipId)
    .order('created_at', { ascending: true });
  if (error || !rows?.length) return [];

  const commentIds = (rows as CommentRow[]).map((r) => r.id);
  const { data: likeRows } = await supabase
    .from('doctor_tip_comment_likes')
    .select('comment_id, user_id')
    .in('comment_id', commentIds);

  const likeCountMap = new Map<string, number>();
  const myLikeSet = new Set<string>();
  for (const row of likeRows ?? []) {
    const cid = (row as { comment_id: string }).comment_id;
    likeCountMap.set(cid, (likeCountMap.get(cid) ?? 0) + 1);
    if (userId && (row as { user_id: string }).user_id === userId) myLikeSet.add(cid);
  }

  const toNode = (row: CommentRow): TipComment => ({
    id: row.id,
    tipId: row.tip_id,
    userId: row.user_id,
    parentId: row.parent_id,
    content: row.content,
    createdAt: row.created_at,
    authorLabel: authorLabel(row.user_id),
    likeCount: likeCountMap.get(row.id) ?? 0,
    likedByMe: myLikeSet.has(row.id),
    replies: [],
  });

  const nodes = (rows as CommentRow[]).map(toNode);
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const roots: TipComment[] = [];
  for (const node of nodes) {
    if (node.parentId && byId.has(node.parentId)) {
      byId.get(node.parentId)!.replies.push(node);
    } else if (!node.parentId) {
      roots.push(node);
    }
  }
  return roots;
}

export async function postTipComment(
  tipId: string,
  content: string,
  parentId?: string | null
): Promise<{ ok: boolean; error?: string }> {
  const userId = await getCurrentUserId();
  if (!userId) return { ok: false, error: '请先登录后再评论' };
  if (!supabase) return { ok: false, error: '未配置 Supabase' };
  const trimmed = content.trim();
  if (!trimmed) return { ok: false, error: '评论内容不能为空' };
  const { error } = await supabase.from('doctor_tip_comments').insert({
    tip_id: tipId,
    user_id: userId,
    parent_id: parentId ?? null,
    content: trimmed,
  });
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function toggleTipCommentLike(commentId: string, liked: boolean): Promise<{ ok: boolean; error?: string }> {
  const userId = await getCurrentUserId();
  if (!userId) return { ok: false, error: '请先登录后再点赞' };
  if (!supabase) return { ok: false, error: '未配置 Supabase' };
  if (liked) {
    const { error } = await supabase.from('doctor_tip_comment_likes').insert({ user_id: userId, comment_id: commentId });
    if (error && !error.message.includes('duplicate')) return { ok: false, error: error.message };
  } else {
    const { error } = await supabase
      .from('doctor_tip_comment_likes')
      .delete()
      .eq('user_id', userId)
      .eq('comment_id', commentId);
    if (error) return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function fetchLikedTipIds(): Promise<string[]> {
  const userId = await getCurrentUserId();
  if (!userId || !supabase) return [];
  const { data } = await supabase
    .from('doctor_tip_likes')
    .select('tip_id, created_at')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  return (data ?? []).map((r) => (r as { tip_id: string }).tip_id);
}

export async function fetchFavoritedTipIds(): Promise<string[]> {
  const userId = await getCurrentUserId();
  if (!userId || !supabase) {
    try {
      const raw = window.localStorage.getItem('gy:favorites');
      if (!raw) return [];
      const items = JSON.parse(raw) as Array<{ entityType: string; entityId: string }>;
      return items.filter((x) => x.entityType === 'doctor_tip').map((x) => x.entityId);
    } catch {
      return [];
    }
  }
  const { data } = await supabase
    .from('favorites')
    .select('entity_id')
    .eq('user_id', userId)
    .eq('entity_type', 'doctor_tip')
    .order('created_at', { ascending: false });
  return (data ?? []).map((r) => (r as { entity_id: string }).entity_id);
}

export async function fetchMyDoctorTips(): Promise<{ liked: string[]; favorited: string[] }> {
  const [liked, favorited] = await Promise.all([fetchLikedTipIds(), fetchFavoritedTipIds()]);
  return { liked, favorited };
}
