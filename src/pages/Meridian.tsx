import React from 'react';
import * as Icons from 'lucide-react';
import { MeridianBodyView } from '../components/MeridianBodyView';

const Meridian: React.FC = () => {
  return (
    <main className="flex min-h-screen max-w-screen-md flex-col px-6 pb-32 pt-24 mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="font-serif text-3xl font-bold text-on-surface">经络交互</h2>
          <p className="font-serif text-sm italic text-outline">拖动器官圆球 · 点击了解具体部位</p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-lg">
          <Icons.Layers size={20} />
        </div>
      </div>

      <MeridianBodyView />

      <div className="mt-8 grid grid-cols-3 gap-4">
        <div className="rounded-xl border border-outline-variant/10 bg-surface-container-low p-4 text-center">
          <span className="mb-1 block text-[10px] font-bold uppercase text-outline">已解锁</span>
          <span className="font-serif text-xl font-bold text-primary">12/12</span>
        </div>
        <div className="rounded-xl border border-outline-variant/10 bg-surface-container-low p-4 text-center">
          <span className="mb-1 block text-[10px] font-bold uppercase text-outline">可交互</span>
          <span className="font-serif text-xl font-bold text-primary">拖动</span>
        </div>
        <div className="rounded-xl border border-outline-variant/10 bg-surface-container-low p-4 text-center">
          <span className="mb-1 block text-[10px] font-bold uppercase text-outline">经络状态</span>
          <span className="font-serif text-xl font-bold text-secondary">通畅</span>
        </div>
      </div>
    </main>
  );
};

export default Meridian;
