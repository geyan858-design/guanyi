import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { createCustomCabinet } from '../data/herbCabinetManage';
import { useAuth } from '../contexts/AuthContext';
import { hasSupabaseConfig } from '../lib/supabaseClient';

const HerbCabinetNew: React.FC = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [title, setTitle] = useState('');
  const [sortOrder, setSortOrder] = useState(100);
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    if (hasSupabaseConfig && !user) {
      setMsg('请先登录后再新建药柜。');
      return;
    }
    setBusy(true);
    const res = await createCustomCabinet(title, sortOrder);
    setBusy(false);
    if (!res.ok) {
      setMsg(res.error ?? '创建失败');
      return;
    }
    setMsg('创建成功。');
    setTimeout(() => navigate('/encyclopedia'), 600);
  };

  return (
    <main className="pt-24 pb-32 px-6 max-w-screen-md mx-auto min-h-screen space-y-8">
      <button
        type="button"
        onClick={() => navigate('/encyclopedia')}
        className="inline-flex items-center gap-1 text-sm text-primary hover:underline font-serif"
      >
        <Icons.ChevronLeft size={16} />
        返回本草百科
      </button>

      <section className="space-y-2">
        <h2 className="text-3xl font-serif font-bold text-on-surface">新建药柜</h2>
        <p className="text-sm text-outline font-serif leading-relaxed">
          新建的药柜会出现在「药柜分类」与「管理药柜」提交列表中。名称请勿与内置四类重复。
        </p>
      </section>

      {loading ? (
        <p className="text-sm text-outline font-serif">加载中…</p>
      ) : hasSupabaseConfig && !user ? (
        <div className="rounded-2xl border border-outline-variant/30 bg-surface-container-low p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-serif">登录后即可在云端创建药柜。</p>
          <button
            type="button"
            onClick={() => navigate('/login?redirect=' + encodeURIComponent('/encyclopedia/cabinets/new'))}
            className="rounded-full bg-primary px-5 py-2 text-sm font-bold text-white"
          >
            去登录
          </button>
        </div>
      ) : (
        <form
          onSubmit={onSubmit}
          className="rounded-3xl border border-outline-variant/20 bg-surface-container-low/80 p-6 space-y-5 shadow-sm"
        >
          <div>
            <label className="mb-1 block text-xs font-bold text-on-surface-variant font-serif">药柜名称</label>
            <input
              className="w-full rounded-2xl border-none bg-background py-3 px-4 font-serif focus:ring-2 focus:ring-primary/20"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="如：化痰药"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-on-surface-variant font-serif">排序权重（数字越小越靠前）</label>
            <input
              type="number"
              className="w-full rounded-2xl border-none bg-background py-3 px-4 font-serif focus:ring-2 focus:ring-primary/20"
              value={sortOrder}
              onChange={(e) => setSortOrder(Number(e.target.value) || 100)}
            />
          </div>
          {msg && <p className="text-sm font-serif text-primary">{msg}</p>}
          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-2xl bg-primary py-3 text-sm font-bold text-white disabled:opacity-60"
          >
            {busy ? '创建中…' : '创建药柜'}
          </button>
        </form>
      )}
    </main>
  );
};

export default HerbCabinetNew;
