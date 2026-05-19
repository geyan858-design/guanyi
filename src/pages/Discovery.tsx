import React from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { cn } from '../lib/utils';

const Discovery: React.FC = () => {
  return (
    <main className="pt-24 pb-32 max-w-screen-md mx-auto px-6 space-y-10">
      {/* Search Section */}
      <section>
        <div className="flex items-center bg-surface-container-low border border-outline-variant/30 rounded-full px-5 py-3 transition-all duration-500 focus-within:ring-2 focus-within:ring-primary/20">
          <Icons.Search className="text-outline mr-3" size={20} />
          <input 
            className="bg-transparent border-none focus:ring-0 w-full text-on-surface placeholder:text-outline/60 font-serif" 
            placeholder="探索节气养生与本草..." 
            type="text"
          />
          <button className="text-primary hover:text-primary-container transition-colors">
            <Icons.Mic size={20} />
          </button>
        </div>
      </section>

      {/* Seasonal Recommendation */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-5 bg-primary rounded-full"></div>
          <h2 className="text-lg font-bold font-serif">节气推荐</h2>
        </div>
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="relative overflow-hidden rounded-xl bg-surface-container p-6 group cursor-pointer border border-outline-variant/10"
        >
          <div className="absolute top-0 right-0 w-32 h-32 opacity-20 transform translate-x-10 -translate-y-10 group-hover:scale-110 transition-transform duration-700">
            <img 
              className="w-full h-full object-contain" 
              alt="水墨草本"
              referrerPolicy="no-referrer"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCO5wAc6-iHrX7-Ots2RwVy_GoupOk7ZuvFzNI_OM8-HaGjlY1MfwRaMojfqCI6UoX9Tofb-vFaMiPmHawmnw5gtrx5FRkr2ge9UgH--xGGBsf6d_7TvxD9DMiWQDFohMWIjgv1QrfjsJWzHPyZPsQNb53j00CC_LCPeqVBeEObreVgGDN8s8lP-jKg_PoKAsTkU-toG-LBGn0KM3aHVeazZGxin1ixxaMVFNTpbE-MqnpHLQD7vPC3s3yatP5D3UvmGnH3LYV8PKQW" 
            />
          </div>
          <div className="relative z-10">
            <span className="text-xs text-primary font-bold tracking-widest uppercase mb-2 block">春分</span>
            <h3 className="text-2xl font-bold mb-2 font-serif">春分润肺食谱</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed max-w-[70%]">春分时节，冷热频繁交替，宜食百合、银耳以润肺生津，调和阴阳平衡。</p>
            <div className="mt-4 flex items-center text-primary text-sm font-bold">
              立即探索 <Icons.ArrowRight className="ml-1" size={16} />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Search History */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <div className="w-1 h-5 bg-primary rounded-full"></div>
            <h2 className="text-lg font-bold font-serif">历史记录</h2>
          </div>
          <button className="text-outline hover:text-error transition-colors">
            <Icons.Trash2 size={20} />
          </button>
        </div>
        <div className="flex flex-wrap gap-3">
          {['惊蛰养生', '四君子汤', '足三里'].map(tag => (
            <div key={tag} className="px-4 py-2 bg-surface-container-low text-on-surface-variant rounded-full text-sm border border-outline-variant/10 hover:bg-surface-variant transition-colors flex items-center cursor-pointer">
              {tag} <Icons.X className="ml-2 opacity-40" size={12} />
            </div>
          ))}
        </div>
      </section>

      {/* Hot Search Categories */}
      <section>
        <div className="flex items-center gap-2 mb-6">
          <div className="w-1 h-5 bg-primary rounded-full"></div>
          <h2 className="text-lg font-bold font-serif">热门搜索</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Herbs & Formulas */}
          <div>
            <h3 className="text-xs font-bold text-outline tracking-widest mb-4 uppercase">本草 · 方剂</h3>
            <div className="flex flex-wrap gap-2">
              {[
                { name: '人参', highlight: true },
                { name: '枸杞子', highlight: false },
                { name: '六味地黄丸', highlight: false },
                { name: '当归', highlight: true },
                { name: '逍遥散', highlight: false },
                { name: '黄芪', highlight: false }
              ].map(item => (
                <span 
                  key={item.name} 
                  className={cn(
                    "px-3 py-1 rounded-sm text-sm transition-all cursor-pointer",
                    item.highlight 
                      ? "bg-secondary-container text-on-secondary-container font-bold shadow-sm" 
                      : "bg-surface-container-high text-on-surface-variant"
                  )}
                >
                  {item.name}
                </span>
              ))}
            </div>
          </div>
          {/* Points & Articles */}
          <div>
            <h3 className="text-xs font-bold text-outline tracking-widest mb-4 uppercase">穴位 · 知识</h3>
            <div className="flex flex-wrap gap-2">
              {[
                { name: '合谷穴', highlight: false },
                { name: '经络调理', highlight: true },
                { name: '太冲', highlight: false },
                { name: '春季祛湿', highlight: false },
                { name: '涌泉穴', highlight: false },
                { name: '失眠调理', highlight: true }
              ].map(item => (
                <span 
                  key={item.name} 
                  className={cn(
                    "px-3 py-1 rounded-sm text-sm transition-all cursor-pointer",
                    item.highlight 
                      ? "bg-secondary-container text-on-secondary-container font-bold shadow-sm" 
                      : "bg-surface-container-high text-on-surface-variant"
                  )}
                >
                  {item.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Decorative Ink Element */}
      <div className="mt-20 flex justify-center opacity-10">
        <img 
          className="w-40 h-auto grayscale" 
          alt="书法笔触"
          referrerPolicy="no-referrer"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuARKmwcQqfhoilu7Nu9OJ2cOF9YI-m04_yFRUHNmD8_ArkHYQjzndg5rqyY_PuRqz_04WmWQLrEtYngAeKOhYabN_2LVgu6Typ8f173bb6zvrHu6ddDLm1HMzyo-gWbbliHz-8YexMXe3N669R66Qrx8uV1t8U0qlEQJ1mE-oZHYeRaTOA1R6K_bDilzFY1cKaQFa3RTUynFM34OJJA-5mdZExJm1uFuYpz5yxHKpHMg0dWCyDj-ZanHw7MlK1ZDRqosSsQK1YhNdZP" 
        />
      </div>
    </main>
  );
};

export default Discovery;
