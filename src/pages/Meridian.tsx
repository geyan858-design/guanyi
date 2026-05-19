import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { cn } from '../lib/utils';

const Meridian: React.FC = () => {
  const [selectedPoint, setSelectedPoint] = useState<string | null>('太冲（LR3）');

  return (
    <main className="pt-24 pb-32 px-6 max-w-screen-md mx-auto min-h-screen flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-serif font-bold text-on-surface">经络交互</h2>
          <p className="text-sm text-outline font-serif italic">探索人体能量的流动</p>
        </div>
        <div className="flex gap-2">
          <button className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-primary shadow-sm">
            <Icons.RotateCcw size={20} />
          </button>
          <button className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-lg">
            <Icons.Layers size={20} />
          </button>
        </div>
      </div>

      {/* 3D Simulation Area */}
      <div className="flex-1 relative bg-surface-container-low rounded-3xl overflow-hidden shadow-inner border border-outline-variant/10 group">
        {/* Background Texture */}
        <div className="absolute inset-0 opacity-5 parchment-texture pointer-events-none"></div>
        
        {/* The "3D" Figure (Image Placeholder) */}
        <div className="absolute inset-0 flex items-center justify-center">
            <img 
              className="h-[90%] w-auto object-contain opacity-80 group-hover:scale-105 transition-transform duration-1000" 
              alt="三维经络人体示意图"
            referrerPolicy="no-referrer"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9M-6vS_S_vXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvXvX" 
          />
        </div>

        {/* Floating Interaction Points */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-[20%] left-[45%] w-4 h-4 bg-secondary rounded-full border-4 border-white shadow-lg cursor-pointer z-20"
          onClick={() => setSelectedPoint('太冲（LR3）')}
        ></motion.div>

        {/* Acupoint Card */}
        <AnimatePresence>
          {selectedPoint && (
            <motion.div 
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute top-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-primary/10 z-30"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-on-surface">{selectedPoint}</h3>
                  <span className="text-xs text-primary font-bold uppercase tracking-widest">足厥阴肝经 · 原穴</span>
                </div>
                <button onClick={() => setSelectedPoint(null)} className="text-outline hover:text-on-surface">
                  <Icons.X size={20} />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="p-3 bg-surface-container rounded-lg">
                  <span className="text-[10px] text-outline uppercase font-bold block mb-1">主治</span>
                  <p className="text-xs text-on-surface-variant font-serif">头痛、眩晕、失眠、月经不调</p>
                </div>
                <div className="p-3 bg-surface-container rounded-lg">
                  <span className="text-[10px] text-outline uppercase font-bold block mb-1">手法</span>
                  <p className="text-xs text-on-surface-variant font-serif">由下向上推揉，力度适中</p>
                </div>
              </div>
              <button className="w-full py-3 bg-primary text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
                <Icons.Play size={16} />
                查看演示视频
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Meridian Selector (Bottom) */}
        <div className="absolute bottom-6 left-6 right-6 flex gap-3 overflow-x-auto no-scrollbar py-2">
          {['肺', '大肠', '胃', '脾', '心', '小肠', '膀胱', '肾', '心包', '三焦', '胆', '肝'].map((m, idx) => (
            <button 
              key={m} 
              className={cn(
                "flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-serif font-bold text-sm transition-all",
                idx === 11 ? "bg-primary text-white shadow-lg scale-110" : "bg-white/80 text-on-surface hover:bg-white"
              )}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Stats / Info Footer */}
      <div className="mt-8 grid grid-cols-3 gap-4">
        <div className="bg-surface-container-low p-4 rounded-xl text-center border border-outline-variant/10">
          <span className="text-[10px] text-outline uppercase font-bold block mb-1">已解锁</span>
          <span className="text-xl font-serif font-bold text-primary">12/14</span>
        </div>
        <div className="bg-surface-container-low p-4 rounded-xl text-center border border-outline-variant/10">
          <span className="text-[10px] text-outline uppercase font-bold block mb-1">今日按揉</span>
          <span className="text-xl font-serif font-bold text-primary">15 分钟</span>
        </div>
        <div className="bg-surface-container-low p-4 rounded-xl text-center border border-outline-variant/10">
          <span className="text-[10px] text-outline uppercase font-bold block mb-1">经络状态</span>
          <span className="text-xl font-serif font-bold text-secondary">通畅</span>
        </div>
      </div>
    </main>
  );
};

export default Meridian;
