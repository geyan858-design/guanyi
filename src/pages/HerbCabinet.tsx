import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate, useParams } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { DataStatusBanner } from '../components/DataStatusBanner';
import { fallbackHerbs, fetchHerbs, type HerbItem } from '../data/content';
import { fetchCustomCabinets, mergeCabinetTitles } from '../data/herbCabinetManage';

const HerbCabinet: React.FC = () => {
  const navigate = useNavigate();
  const { category = '' } = useParams();
  const [search, setSearch] = useState('');
  const [herbs, setHerbs] = useState<HerbItem[]>(fallbackHerbs);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [usedFallback, setUsedFallback] = useState(false);
  const [allowedCabinetTitles, setAllowedCabinetTitles] = useState<Set<string>>(
    () => new Set(mergeCabinetTitles([]))
  );

  const cabinetName = decodeURIComponent(category);
  const validCabinet = allowedCabinetTitles.has(cabinetName);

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

  useEffect(() => {
    let mounted = true;
    fetchCustomCabinets().then((res) => {
      if (!mounted) return;
      setAllowedCabinetTitles(new Set(mergeCabinetTitles(res.rows)));
    });
    return () => {
      mounted = false;
    };
  }, []);

  const cabinetHerbs = useMemo(() => {
    if (!validCabinet) return [];
    const query = search.trim();
    const inCabinet = herbs.filter((h) => h.category === cabinetName);
    if (!query) return inCabinet;
    return inCabinet.filter((item) => `${item.name}${item.latin}${item.tag}`.includes(query));
  }, [cabinetName, herbs, search, validCabinet]);

  return (
    <main className="pt-24 pb-32 px-6 max-w-screen-md mx-auto min-h-screen space-y-8">
      <section className="space-y-4">
        <button
          type="button"
          onClick={() => navigate('/encyclopedia')}
          className="inline-flex items-center gap-1 text-sm text-primary hover:underline font-serif"
        >
          <Icons.ChevronLeft size={16} />
          返回本草百科
        </button>
        <h2 className="text-4xl font-serif font-bold text-on-surface">{cabinetName || '药柜分类'}</h2>
        <p className="text-sm text-outline font-serif">当前药柜内草本列表。</p>
        <div className="relative">
          <Icons.Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={20} />
          <input
            className="w-full bg-surface-container-low border-none rounded-2xl py-4 pl-12 pr-4 font-serif italic focus:ring-2 focus:ring-primary/20"
            placeholder="搜索当前药柜内草本..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
          />
        </div>
        {!loading && <DataStatusBanner fetchError={fetchError} usedFallback={usedFallback} />}
      </section>

      {!validCabinet && (
        <section className="bg-error/5 border border-error/20 rounded-2xl p-5 text-sm text-on-surface font-serif">
          未识别的药柜分类，请返回本草百科重新选择。
        </section>
      )}

      {validCabinet && (
        <section className="space-y-6">
          {loading && <p className="text-sm text-outline">正在加载草本数据...</p>}
          {!loading && cabinetHerbs.length === 0 && (
            <p className="text-sm text-outline">该药柜暂无草本或未匹配到搜索结果。</p>
          )}
          <div className="grid grid-cols-2 gap-6">
            {cabinetHerbs.map((herb) => (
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
      )}
    </main>
  );
};

export default HerbCabinet;
