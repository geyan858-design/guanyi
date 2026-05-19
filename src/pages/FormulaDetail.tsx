import React from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { cn } from '../lib/utils';

const FormulaDetail: React.FC = () => {
  return (
    <main className="pt-24 pb-32 px-6 max-w-screen-md mx-auto min-h-screen space-y-12">
      {/* Hero Section */}
      <section className="relative">
        <div className="absolute -top-10 -right-10 w-48 h-48 bg-secondary-container/10 rounded-full blur-3xl -z-10"></div>
        <div className="flex justify-between items-end">
          <div className="space-y-2">
            <span className="text-secondary font-bold tracking-widest uppercase text-xs">《太平惠民和剂局方》</span>
            <h2 className="text-5xl font-serif font-bold text-on-surface tracking-tighter">四君子汤</h2>
            <p className="text-on-surface-variant font-serif italic">益气健脾，脾胃气虚之首选</p>
          </div>
          <div className="red-seal text-xl">正宗传承</div>
        </div>
      </section>

      {/* Formula Logic (Jun-Chen-Zuo-Shi) */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-1 h-5 bg-secondary rounded-full"></div>
          <h3 className="text-xl font-bold font-serif">组方逻辑 (君臣佐使)</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-6 bg-surface-container-low rounded-xl border-l-4 border-secondary shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center font-bold text-sm">君</span>
              <h4 className="font-bold font-serif text-lg">人参（Ginseng）</h4>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed font-serif">大补元气，健脾养胃。为方中之核心，直指气虚之本。</p>
          </div>
          <div className="p-6 bg-surface-container-low rounded-xl border-l-4 border-primary shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">臣</span>
              <h4 className="font-bold font-serif text-lg">白术（Atractylodes）</h4>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed font-serif">苦温燥湿，健脾助运。协同人参增强健脾之力。</p>
          </div>
          <div className="p-6 bg-surface-container-low rounded-xl border-l-4 border-tertiary shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 rounded-full bg-tertiary text-white flex items-center justify-center font-bold text-sm">佐</span>
              <h4 className="font-bold font-serif text-lg">茯苓（Poria）</h4>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed font-serif">甘淡渗湿，健脾安神。使脾气升发，水湿得运。</p>
          </div>
          <div className="p-6 bg-surface-container-low rounded-xl border-l-4 border-outline shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 rounded-full bg-outline text-white flex items-center justify-center font-bold text-sm">使</span>
              <h4 className="font-bold font-serif text-lg">甘草（Licorice）</h4>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed font-serif">甘平补中，调和诸药。使全方药性平和，不伤正气。</p>
          </div>
        </div>
      </section>

      {/* Pharmacological Analysis (Chart Simulation) */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-1 h-5 bg-secondary rounded-full"></div>
          <h3 className="text-xl font-bold font-serif">现代药理分析</h3>
        </div>
        <div className="bg-surface-container p-8 rounded-2xl relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 parchment-texture"></div>
          <div className="relative z-10 space-y-6">
            <div className="flex items-end gap-4 h-40">
              {[
                { label: '免疫调节', value: '85%' },
                { label: '消化促进', value: '92%' },
                { label: '抗疲劳', value: '78%' },
                { label: '抗氧化', value: '65%' }
              ].map((item, idx) => (
                <div key={item.label} className="flex-1 flex flex-col items-center gap-2">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: item.value }}
                    transition={{ delay: idx * 0.2, duration: 1 }}
                    className="w-full bg-secondary/20 rounded-t-lg relative group"
                  >
                    <div className="absolute inset-0 bg-secondary opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg"></div>
                  </motion.div>
                  <span className="text-[10px] font-bold text-outline uppercase tracking-tighter whitespace-nowrap">{item.label}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-on-surface-variant italic font-serif text-center opacity-80">
              基于 2024 年《中国中药杂志》临床研究数据
            </p>
          </div>
        </div>
      </section>

      {/* Case Study */}
      <section className="bg-secondary/5 p-8 rounded-3xl border border-secondary/10 space-y-4">
        <div className="flex items-center gap-3">
          <Icons.FileText className="text-secondary" size={24} />
          <h3 className="text-xl font-bold font-serif text-on-secondary-container">临床医案</h3>
        </div>
        <p className="text-on-surface-variant leading-relaxed font-serif">
          患者，男，45岁。长期劳累，食欲不振，面色萎黄，脉虚弱。辨证为脾胃气虚。投以四君子汤加减，服药七剂后，食欲明显改善，精神转佳。
        </p>
        <div className="flex items-center gap-2 pt-2">
          <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center">
            <Icons.User size={16} className="text-secondary" />
          </div>
          <span className="text-xs font-bold text-secondary uppercase tracking-widest">主治医师：李时珍 (模拟)</span>
        </div>
      </section>

      {/* Preparation Tips */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-1 h-5 bg-secondary rounded-full"></div>
          <h3 className="text-xl font-bold font-serif">煎煮建议</h3>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="flex flex-col items-center text-center p-4 bg-surface-container-low rounded-xl">
            <Icons.Timer className="text-secondary mb-2" size={24} />
            <span className="text-xs font-bold font-serif">文火煎煮</span>
            <span className="text-[10px] text-outline">45 分钟</span>
          </div>
          <div className="flex flex-col items-center text-center p-4 bg-surface-container-low rounded-xl">
            <Icons.Droplets className="text-secondary mb-2" size={24} />
            <span className="text-xs font-bold font-serif">加水比例</span>
            <span className="text-[10px] text-outline">1:5</span>
          </div>
          <div className="flex flex-col items-center text-center p-4 bg-surface-container-low rounded-xl">
            <Icons.Coffee className="text-secondary mb-2" size={24} />
            <span className="text-xs font-bold font-serif">温服</span>
            <span className="text-[10px] text-outline">早晚各一次</span>
          </div>
        </div>
      </section>

      {/* FAB */}
      <button className="fixed bottom-24 right-6 w-14 h-14 bg-secondary text-white rounded-full shadow-lg shadow-secondary/30 flex items-center justify-center z-40 transition-transform active:scale-95">
        <Icons.ShoppingCart size={24} />
      </button>
    </main>
  );
};

export default FormulaDetail;
