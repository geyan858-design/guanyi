import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { SolarTermCarousel } from '../components/SolarTermCarousel';
import { CATEGORIES } from '../constants';
import { cn } from '../lib/utils';

const Home: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="pt-20 pb-32 px-4 space-y-8 max-w-md mx-auto">
      <SolarTermCarousel />

      {/* Search Bar */}
      <div className="relative group">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <Icons.Search className="text-outline" size={20} />
        </div>
        <input 
          className="w-full bg-surface-container-lowest border-0 border-b border-outline/30 focus:border-primary focus:ring-0 py-4 pl-12 pr-12 font-serif italic text-on-surface placeholder:text-outline/60 transition-all rounded-t-lg" 
          placeholder="探索节气养生与本草..." 
          type="text"
        />
        <div className="absolute inset-y-0 right-4 flex items-center cursor-pointer hover:text-primary transition-colors">
          <Icons.Mic size={20} />
        </div>
      </div>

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
              onClick={() => navigate(cat.id === 'meridian' ? '/meridian' : cat.id === 'encyclopedia' ? '/encyclopedia' : cat.id === 'formula' ? '/formula' : '/')}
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

      {/* Featured Article */}
      <section className="pb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-black font-serif tracking-tight">今日精选</h2>
          <span className="text-primary text-sm font-serif italic cursor-pointer">查看往期</span>
        </div>
        <article 
          onClick={() => navigate('/recipes')}
          className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group cursor-pointer"
        >
          <div className="h-56 relative overflow-hidden">
            <img 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              alt="云雾山峦"
              referrerPolicy="no-referrer"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2Y6nQnZ7F3x8ioCjB18-cAkwylNKmNYIcPiJCi47l5zGc5v0Va-_hrPe7KGEJPTZDP6Mtx7oTFH-rFP7NXu0aDWUiwTjnNSAw-RIgjBbNfohs8XysfOm8ZduBoxyq3zbYjTYv8HHEeQxnanQYwKfhlzKK2F36xYpyWm9dNIfsNHNxinVCYTUT6f5l_OHeblihc6Do9sWvkXN1S62LUqMsNPi8pc_Aj12jj0ORYj2hGNH7iOG5mOpWdRKCcSIoDKPj26nyeWLnPkq6" 
            />
            <div className="absolute top-4 left-4 px-3 py-1 bg-secondary-container/90 backdrop-blur-sm text-on-secondary-container rounded-sm text-xs font-serif flex items-center gap-1">
              <Icons.Palette size={14} />
              医理
            </div>
          </div>
          <div className="p-6 space-y-3">
            <h3 className="text-xl font-bold font-serif leading-tight text-on-surface">顺应春风：春季排毒全指南</h3>
            <p className="text-on-surface-variant text-sm line-clamp-2 font-serif opacity-80">春属木，主升发。了解传统运动与饮食如何帮助肝脏排毒...</p>
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                  <Icons.User size={12} className="text-primary" />
                </div>
                <span className="text-[10px] uppercase tracking-widest text-outline font-bold">张伟 医师</span>
              </div>
              <span className="text-[10px] text-outline">8 分钟阅读</span>
            </div>
          </div>
        </article>
      </section>

      {/* FAB */}
      <button className="fixed right-6 bottom-28 w-14 h-14 bg-primary text-white rounded-full shadow-[0_4px_24px_rgba(19,52,28,0.15)] flex items-center justify-center group active:scale-95 transition-transform z-40">
        <Icons.Sprout size={24} />
      </button>
    </div>
  );
};

export default Home;
