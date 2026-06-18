import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { fetchDoctorTips, getLocalDoctorTips, type DoctorTipWithStats } from '../data/doctorTipsLoad';
import { cn } from '../lib/utils';

const SEASON_STYLE: Record<string, string> = {
  春: 'bg-primary/10 text-primary',
  夏: 'bg-secondary/10 text-secondary',
  秋: 'bg-tertiary/10 text-tertiary',
  冬: 'bg-on-primary-container/10 text-on-primary-container',
  通用: 'bg-outline/10 text-outline',
};

const DoctorTipsHall: React.FC = () => {
  const [tips, setTips] = useState<DoctorTipWithStats[]>(() => getLocalDoctorTips());
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    setRefreshing(true);
    fetchDoctorTips()
      .then(({ tips: items }) => {
        if (items.length > 0) setTips(items);
      })
      .finally(() => setRefreshing(false));
  }, []);

  return (
    <main className="pt-24 pb-32 px-4 max-w-screen-md mx-auto min-h-screen space-y-6">
      <section className="space-y-2">
        <p className="text-[10px] font-bold text-outline uppercase tracking-widest">名医妙招</p>
        <h1 className="text-3xl font-serif font-bold text-on-surface">养生小妙招</h1>
        <p className="text-sm text-on-surface-variant font-serif">历代名医经验摘录，可读、可赞、可收藏、可评论</p>
        {refreshing && (
          <p className="text-[10px] text-outline font-serif">正在同步云端数据…</p>
        )}
      </section>

      <div className="space-y-4">
        {tips.map((tip, idx) => (
          <motion.div
            key={tip.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(idx * 0.02, 0.12) }}
          >
            <Link
              to={`/doctor-tips/${tip.id}`}
              className="block bg-surface-container-low rounded-2xl p-5 border border-outline-variant/10 hover:bg-surface-container-high transition-colors"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="min-w-0">
                  <span
                    className={cn(
                      'inline-block px-2 py-0.5 rounded-full text-[10px] font-bold mb-2',
                      SEASON_STYLE[tip.season] ?? SEASON_STYLE['通用']
                    )}
                  >
                    {tip.season}
                  </span>
                  <h2 className="font-serif font-bold text-lg text-on-surface leading-snug">{tip.title}</h2>
                  <p className="text-xs text-on-surface-variant font-serif mt-1">
                    {tip.doctorName} · {tip.doctorTitle}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-primary-container/30 flex items-center justify-center shrink-0">
                  <Icons.Sparkles className="text-on-primary-container" size={18} />
                </div>
              </div>
              <p className="text-sm text-on-surface-variant font-serif line-clamp-2 leading-relaxed">{tip.summary}</p>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {tip.tags.map((tag) => (
                  <span key={tag} className="text-[10px] px-2 py-0.5 rounded-md bg-surface-container text-outline font-serif">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-4 mt-3 text-[10px] text-outline font-bold">
                <span className="flex items-center gap-1">
                  <Icons.Heart size={12} /> {tip.likeCount}
                </span>
                <span className="flex items-center gap-1">
                  <Icons.MessageCircle size={12} /> {tip.commentCount}
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </main>
  );
};

export default DoctorTipsHall;
