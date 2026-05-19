import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { cn } from '../lib/utils';
import { DataStatusBanner } from '../components/DataStatusBanner';
import { fallbackHerbs, fetchHerbs, type HerbItem } from '../data/content';

type CabinetDef = {
  title: string;
  Icon: React.ComponentType<{ className?: string; size?: number }>;
  color: string;
  textColor: string;
};

/** 百科「药柜分类」固定四类，数据仍来自 Supabase herbs.category */
const BUILTIN_DEFS: CabinetDef[] = [
  { title: '解表药', Icon: Icons.Wind, color: 'bg-primary/10', textColor: 'text-primary' },
  { title: '清热药', Icon: Icons.Flame, color: 'bg-secondary/10', textColor: 'text-secondary' },
  { title: '补益药', Icon: Icons.HeartPulse, color: 'bg-tertiary/10', textColor: 'text-tertiary' },
  { title: '理气药', Icon: Icons.Activity, color: 'bg-primary-container/20', textColor: 'text-on-primary-container' },
];

const HerbEncyclopedia: React.FC = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [herbs, setHerbs] = useState<HerbItem[]>(fallbackHerbs);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [usedFallback, setUsedFallback] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetchHerbs()
      .then((res) => {
        if (!mounted) return;
        setHerbs(res.items);
        setFetchError(res.fetchError);
        setUsedFallback(res.usedFallback);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const cabinetCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const c of BUILTIN_DEFS) {
      const n = herbs.filter((h) => h.category === c.title).length;
      map.set(c.title, n);
    }
    return map;
  }, [herbs]);

  const filteredHerbs = useMemo(() => {
    const query = search.trim();
    if (!query) return herbs;
    return herbs.filter((item) => `${item.name}${item.latin}${item.tag}`.includes(query));
  }, [herbs, search]);

  return (
    <main className="pt-24 pb-32 px-6 max-w-screen-md mx-auto min-h-screen space-y-12">
      <section className="space-y-4">
        <h2 className="text-4xl font-serif font-bold text-on-surface">本草百科</h2>
        <div className="relative">
          <Icons.Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={20} />
          <input
            className="w-full bg-surface-container-low border-none rounded-2xl py-4 pl-12 pr-4 font-serif italic focus:ring-2 focus:ring-primary/20"
            placeholder="搜索草本、功效或性味..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
          />
        </div>
        {!loading && <DataStatusBanner fetchError={fetchError} usedFallback={usedFallback} />}
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xl font-bold font-serif">药柜分类</h3>
          <button
            type="button"
            onClick={() => navigate('/encyclopedia/manage')}
            className="text-primary text-sm font-serif italic hover:underline shrink-0"
          >
            管理药柜
          </button>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {BUILTIN_DEFS.map((cat, idx) => {
            const count = cabinetCounts.get(cat.title) ?? 0;
            const Icon = cat.Icon;
            return (
              <motion.div
                key={cat.title}
                role="button"
                tabIndex={0}
                onClick={() => navigate(`/encyclopedia/cabinet/${encodeURIComponent(cat.title)}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/encyclopedia/cabinet/${encodeURIComponent(cat.title)}`);
                  }
                }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={cn(
                  'flex items-center justify-between p-6 bg-surface-container-low rounded-2xl border transition-colors cursor-pointer group',
                  'border-outline-variant/10 hover:bg-surface-container-high'
                )}
              >
                <div className="flex items-center gap-4">
                  <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', cat.color)}>
                    <Icon className={cat.textColor} size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold font-serif text-lg">{cat.title}</h4>
                    <p className="text-xs text-outline font-sans uppercase tracking-widest">{count} 种草本</p>
                  </div>
                </div>
                <Icons.ChevronRight
                  className="text-outline group-hover:text-on-surface transition-colors"
                  size={20}
                />
              </motion.div>
            );
          })}

          <motion.button
            type="button"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => navigate('/encyclopedia/cabinets/new')}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-primary/35 bg-primary/5 py-5 text-sm font-bold text-primary font-serif hover:bg-primary/10 transition-colors"
          >
            <Icons.PlusCircle size={20} />
            新建药柜
          </motion.button>
        </div>
        <p className="text-xs text-outline font-serif px-1">
          自定义药柜请在「新建药柜」或「管理药柜」中维护；百科首页药柜分类固定为以上四类，草本数据均来自云端 <code className="text-[10px]">herbs</code> 表。
        </p>
      </section>

      <section className="space-y-6">
        <h3 className="text-xl font-bold font-serif">热门草本</h3>
        {loading && <p className="text-sm text-outline">正在加载草本数据...</p>}
        {!loading && filteredHerbs.length === 0 && (
          <p className="text-sm text-outline">未搜索到相关草本，请更换关键词。</p>
        )}
        <div className="grid grid-cols-2 gap-6">
          {filteredHerbs.map((herb) => (
            <motion.div
              key={herb.id}
              whileHover={{ y: -5 }}
              onClick={() => navigate(`/herb-detail?id=${encodeURIComponent(herb.id)}`)}
              className="bg-surface-container-low rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group cursor-pointer"
            >
              <div className="h-40 relative overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  alt={herb.name}
                  referrerPolicy="no-referrer"
                  src={herb.img}
                  onError={(e) => {
                    e.currentTarget.src = fallbackHerbs[0].img;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-3 left-3">
                  <span className="text-white font-serif font-bold text-lg">{herb.name}</span>
                </div>
              </div>
              <div className="p-4 space-y-2">
                <p className="text-[10px] text-outline font-sans uppercase tracking-widest">{herb.latin}</p>
                <span className="inline-block px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded-sm">
                  {herb.tag}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="flex justify-center opacity-5 pointer-events-none">
        <Icons.Leaf size={120} />
      </div>
    </main>
  );
};

export default HerbEncyclopedia;
