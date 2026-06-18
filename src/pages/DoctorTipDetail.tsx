import React, { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { fetchDoctorTipById, type DoctorTipWithStats } from '../data/doctorTipsLoad';
import { getDoctorTipById } from '../data/doctorTips';
import {
  fetchTipComments,
  isTipFavorited,
  isTipLiked,
  postTipComment,
  toggleTipCommentLike,
  toggleTipFavorite,
  toggleTipLike,
  type TipComment,
} from '../data/doctorTipSocial';
import { useAuth } from '../contexts/AuthContext';
import { cn } from '../lib/utils';

function formatTime(iso: string) {
  try {
    return new Date(iso).toLocaleString('zh-CN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  } catch {
    return iso;
  }
}

const CommentItem: React.FC<{
  comment: TipComment;
  onReply: (id: string) => void;
  onLikeToggle: (id: string, liked: boolean) => void;
  depth?: number;
}> = ({ comment, onReply, onLikeToggle, depth = 0 }) => (
  <div className={cn('space-y-2', depth > 0 && 'ml-5 pl-3 border-l border-outline-variant/20')}>
    <div className="bg-surface-container-low rounded-xl p-4 space-y-2">
      <div className="flex justify-between gap-2">
        <span className="text-xs font-bold font-serif text-on-surface">{comment.authorLabel}</span>
        <span className="text-[10px] text-outline shrink-0">{formatTime(comment.createdAt)}</span>
      </div>
      <p className="text-sm text-on-surface-variant font-serif leading-relaxed">{comment.content}</p>
      <div className="flex gap-4">
        <button
          type="button"
          onClick={() => onLikeToggle(comment.id, !comment.likedByMe)}
          className={cn(
            'flex items-center gap-1 text-[10px] font-bold',
            comment.likedByMe ? 'text-secondary' : 'text-outline'
          )}
        >
          <Icons.Heart size={14} fill={comment.likedByMe ? 'currentColor' : 'none'} />
          {comment.likeCount || '赞'}
        </button>
        {depth === 0 && (
          <button type="button" onClick={() => onReply(comment.id)} className="text-[10px] font-bold text-outline">
            回复
          </button>
        )}
      </div>
    </div>
    {comment.replies.map((r) => (
      <CommentItem key={r.id} comment={r} onReply={onReply} onLikeToggle={onLikeToggle} depth={depth + 1} />
    ))}
  </div>
);

const DoctorTipDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [tip, setTip] = useState<DoctorTipWithStats | null>(() => {
    const local = id ? getDoctorTipById(id) : undefined;
    return local ? { ...local, sortOrder: 0, likeCount: 0, commentCount: 0 } : null;
  });
  const [comments, setComments] = useState<TipComment[]>([]);
  const [liked, setLiked] = useState(false);
  const [favorited, setFavorited] = useState(false);
  const [loadingSocial, setLoadingSocial] = useState(true);
  const [actionError, setActionError] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const reloadComments = useCallback(async (tipId: string) => {
    setComments(await fetchTipComments(tipId));
  }, []);

  useEffect(() => {
    if (!id) return;

    const local = getDoctorTipById(id);
    if (local) {
      setTip({ ...local, sortOrder: 0, likeCount: 0, commentCount: 0 });
    }

    setLoadingSocial(true);
    fetchDoctorTipById(id).then(({ tip: remoteTip }) => {
      if (remoteTip) setTip(remoteTip);
    });

    const tipId = id;
    void (async () => {
      const [l, f, commentList] = await Promise.all([
        isTipLiked(tipId),
        isTipFavorited(tipId),
        fetchTipComments(tipId),
      ]);
      setLiked(l);
      setFavorited(f);
      setComments(commentList);
      setLoadingSocial(false);
    })();
  }, [id]);

  const requireLogin = () => {
    if (!user) {
      setActionError('请先登录后再操作');
      return false;
    }
    return true;
  };

  if (!tip) {
    return (
      <main className="pt-24 pb-32 px-4 text-center space-y-3">
        <p className="font-serif">未找到该妙招</p>
        <Link to="/doctor-tips" className="text-primary text-sm font-serif">
          返回列表
        </Link>
      </main>
    );
  }

  const paragraphs = tip.content.split('\n\n').filter(Boolean);

  return (
    <main className="pt-24 pb-32 px-4 max-w-screen-md mx-auto min-h-screen space-y-6">
      <Link to="/doctor-tips" className="inline-flex items-center gap-1 text-xs text-outline font-serif hover:text-primary">
        <Icons.ChevronLeft size={14} /> 返回妙招列表
      </Link>

      <header className="space-y-3">
        <span className="inline-block px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold">{tip.season}</span>
        <h1 className="text-2xl font-serif font-bold text-on-surface leading-snug">{tip.title}</h1>
        <p className="text-sm text-on-surface-variant font-serif">
          {tip.doctorName} · {tip.doctorTitle}
        </p>
        <p className="text-sm text-primary/90 font-serif italic border-l-2 border-primary/30 pl-3">{tip.summary}</p>
      </header>

      <article className="space-y-4 font-serif text-on-surface-variant leading-relaxed text-sm">
        {paragraphs.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </article>

      <section className="flex items-center gap-3 pt-2">
        <button
          type="button"
          onClick={async () => {
            if (!requireLogin()) return;
            const next = !liked;
            const res = await toggleTipLike(tip.id, next);
            if (res.ok) {
              setLiked(next);
              setTip({ ...tip, likeCount: Math.max(0, tip.likeCount + (next ? 1 : -1)) });
            } else setActionError(res.error ?? '失败');
          }}
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold font-serif',
            liked ? 'bg-secondary/15 text-secondary' : 'bg-surface-container-low text-outline'
          )}
        >
          <Icons.Heart size={18} fill={liked ? 'currentColor' : 'none'} />
          {tip.likeCount}
        </button>
        <button
          type="button"
          onClick={async () => {
            if (!requireLogin()) return;
            const next = !favorited;
            await toggleTipFavorite(tip.id, tip.title, next);
            setFavorited(next);
          }}
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold font-serif',
            favorited ? 'bg-primary/15 text-primary' : 'bg-surface-container-low text-outline'
          )}
        >
          <Icons.Bookmark size={18} fill={favorited ? 'currentColor' : 'none'} />
          收藏
        </button>
      </section>

      {!user && (
        <p className="text-xs text-outline font-serif">
          <Link to="/login" className="text-primary font-bold">
            登录
          </Link>
          后可点赞、收藏与评论
        </p>
      )}
      {actionError && <p className="text-xs text-error">{actionError}</p>}

      <section className="border-t border-outline-variant/15 pt-6 space-y-4">
        <h2 className="font-serif font-bold text-lg">
          评论 · {loadingSocial ? '…' : tip.commentCount}
        </h2>
        {replyTo && (
          <div className="flex justify-between text-xs text-primary bg-primary/5 rounded-lg px-3 py-2 font-serif">
            <span>回复评论中</span>
            <button type="button" onClick={() => setReplyTo(null)}>
              取消
            </button>
          </div>
        )}
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          disabled={!user || submitting}
          rows={3}
          placeholder={user ? '分享你的体会…' : '登录后评论'}
          className="w-full rounded-xl border border-outline-variant/20 bg-surface-container-low px-4 py-3 text-sm font-serif resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
        />
        <button
          type="button"
          disabled={!user || submitting || !draft.trim()}
          onClick={async () => {
            if (!requireLogin()) return;
            setSubmitting(true);
            const res = await postTipComment(tip.id, draft, replyTo);
            if (res.ok) {
              setDraft('');
              setReplyTo(null);
              await reloadComments(tip.id);
              setTip({ ...tip, commentCount: tip.commentCount + 1 });
            } else setActionError(res.error ?? '发送失败');
            setSubmitting(false);
          }}
          className="px-5 py-2 rounded-full bg-primary text-white text-sm font-bold font-serif disabled:opacity-50"
        >
          {submitting ? '发送中…' : replyTo ? '发送回复' : '发表评论'}
        </button>

        <div className="space-y-4">
          {comments.length === 0 && <p className="text-sm text-outline text-center py-4 font-serif">暂无评论</p>}
          {comments.map((c) => (
            <CommentItem
              key={c.id}
              comment={c}
              onReply={(pid) => {
                if (requireLogin()) setReplyTo(pid);
              }}
              onLikeToggle={async (cid, next) => {
                if (!requireLogin()) return;
                const res = await toggleTipCommentLike(cid, next);
                if (res.ok) await reloadComments(tip.id);
                else setActionError(res.error ?? '失败');
              }}
            />
          ))}
        </div>
      </section>

      <p className="text-[10px] text-outline text-center font-serif pb-4">内容供文化科普参考，不构成医疗建议。如有不适请就医。</p>
    </main>
  );
};

export default DoctorTipDetail;
