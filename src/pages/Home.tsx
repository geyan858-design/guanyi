import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { SolarTermCarousel } from '../components/SolarTermCarousel';
import { FeaturedSection } from '../components/FeaturedSection';
import { GlobalSearchBar } from '../components/GlobalSearchBar';
import { CATEGORIES } from '../constants';
import { cn } from '../lib/utils';

const Home: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="pt-20 pb-32 px-4 space-y-8 max-w-md mx-auto">
      <SolarTermCarousel />

      <GlobalSearchBar variant="bar" placeholder="探索节气养生与本草..." />

      {/* Core Grid */}
      <section className="grid grid-cols-2 gap-4">
        {CATEGORIES.map((cat, idx) => {
          const Icon = (Icons as any)[cat.icon];
          return (
            <motion.div 
              key={cat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              onClick={() =>
                navigate(
                  cat.id === 'meridian'
                    ? '/meridian'
                    : cat.id === 'encyclopedia'
                      ? '/encyclopedia'
                      : cat.id === 'formula'
                        ? '/formula'
                        : cat.id === 'lecture'
                          ? '/doctor-tips'
                          : '/'
                )
              }
              className="aspect-square rounded-xl bg-surface-container flex flex-col items-center justify-center p-6 space-y-3 hover:bg-surface-container-high transition-colors cursor-pointer group"
            >
              <div className="relative w-16 h-16 flex items-center justify-center">
                <div className={cn("absolute inset-0 rounded-full blur-xl group-hover:scale-125 transition-transform", cat.color)}></div>
                <Icon className={cn("text-4xl", cat.iconColor)} size={40} />
              </div>
              <span className="font-serif font-bold text-on-surface tracking-wide">{cat.label}</span>
            </motion.div>
          );
        })}
      </section>

      {/* 今日宜忌 */}
      <section className="bg-surface-container-low rounded-xl p-6 relative overflow-hidden shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-secondary-container/20 flex items-center justify-center">
              <Icons.Sun className="text-on-secondary-container" size={20} />
            </div>
            <div>
              <h3 className="font-bold text-lg font-serif">卯时</h3>
              <p className="text-[10px] text-outline uppercase tracking-widest">05:00 — 07:00</p>
            </div>
          </div>
          <span className="text-xs font-serif italic text-primary">调理气血</span>
        </div>
        <div className="grid grid-cols-2 gap-8 relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-outline-variant/15"></div>
          {/* Do */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-primary">
              <Icons.CheckCircle size={18} />
              <span className="font-bold font-serif text-lg">宜</span>
            </div>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5"></span>
                <span>轻缓拉伸</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5"></span>
                <span>饮温开水</span>
              </li>
            </ul>
          </div>
          {/* Don't */}
          <div className="space-y-4 pl-4">
            <div className="flex items-center gap-2 text-error">
              <Icons.XCircle size={18} />
              <span className="font-bold font-serif text-lg">忌</span>
            </div>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-error mt-1.5"></span>
                <span>油腻重口</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-error mt-1.5"></span>
                <span>暴躁动怒</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <FeaturedSection />

      {/* FAB */}
      <button className="fixed right-6 bottom-28 w-14 h-14 bg-primary text-white rounded-full shadow-[0_4px_24px_rgba(19,52,28,0.15)] flex items-center justify-center group active:scale-95 transition-transform z-40">
        <Icons.Sprout size={24} />
      </button>
    </div>
  );
};

export default Home;
