import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { fetchDoctorTipsByIds, type DoctorTipWithStats } from '../data/doctorTipsLoad';
import { fetchMyDoctorTips } from '../data/doctorTipSocial';

type Tab = 'liked' | 'favorited';

const ProfileDoctorTips: React.FC = () => {
  const [tab, setTab] = useState<Tab>('liked');
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [favoritedIds, setFavoritedIds] = useState<string[]>([]);
  const [tips, setTips] = useState<DoctorTipWithStats[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyDoctorTips().then(({ liked, favorited }) => {
      setLikedIds(liked);
      setFavoritedIds(favorited);
    });
  }, []);

  useEffect(() => {
    const ids = tab === 'liked' ? likedIds : favoritedIds;
    setLoading(true);
    fetchDoctorTipsByIds(ids)
      .then(setTips)
      .finally(() => setLoading(false));
  }, [tab, likedIds, favoritedIds]);

  return (
    <main className="pt-24 pb-32 px-4 max-w-screen-md mx-auto min-h-screen space-y-6">
      <Link to="/profile" className="inline-flex items-center gap-1 text-xs text-outline font-serif hover:text-primary">
        <Icons.ChevronLeft size={14} /> 返回我的
      </Link>
      <h1 className="text-2xl font-serif font-bold text-on-surface">我的妙招</h1>

      <div className="flex gap-2 p-1 bg-surface-container-low rounded-xl">
        <button
          type="button"
          onClick={() => setTab('liked')}
          className={`flex-1 py-2 rounded-lg text-sm font-bold font-serif ${tab === 'liked' ? 'bg-background text-secondary shadow-sm' : 'text-outline'}`}
        >
          点赞 ({likedIds.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('favorited')}
          className={`flex-1 py-2 rounded-lg text-sm font-bold font-serif ${tab === 'favorited' ? 'bg-background text-primary shadow-sm' : 'text-outline'}`}
        >
          收藏 ({favoritedIds.length})
        </button>
      </div>

      {loading && <p className="text-center text-sm text-outline py-8 font-serif">加载中…</p>}
      {!loading && tips.length === 0 && (
        <section className="text-center py-12 space-y-3">
          <Icons.Sparkles className="mx-auto text-outline" size={36} />
          <p className="text-sm text-on-surface-variant font-serif">{tab === 'liked' ? '还没有点赞的妙招' : '还没有收藏的妙招'}</p>
          <Link to="/doctor-tips" className="text-primary text-sm font-bold font-serif">
            去名医妙招看看
          </Link>
        </section>
      )}

      <div className="space-y-3">
        {tips.map((tip) => (
          <Link
            key={tip.id}
            to={`/doctor-tips/${tip.id}`}
            className="block p-4 bg-surface-container-low rounded-xl border border-outline-variant/10 hover:bg-surface-container-high"
          >
            <h3 className="font-serif font-bold text-on-surface">{tip.title}</h3>
            <p className="text-xs text-outline font-serif mt-1">
              {tip.doctorName} · {tip.season}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
};

export default ProfileDoctorTips;
