import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { cn } from '../lib/utils';
import { RecipeWorkshopSection } from '../components/RecipeWorkshopSection';
import { SolarTermRecommendSection } from '../components/SolarTermRecommendSection';
import { GlobalSearchBar } from '../components/GlobalSearchBar';
import {
  HOT_SEARCH_TAGS,
  clearSearchHistory,
  readSearchHistory,
  removeSearchHistoryItem,
} from '../data/globalSearch';

const Discovery: React.FC = () => {
  const navigate = useNavigate();
  const [history, setHistory] = useState(() => readSearchHistory());

  const goSearch = (term: string) => {
    navigate(`/search?q=${encodeURIComponent(term)}`);
  };

  const refreshHistory = () => setHistory(readSearchHistory());

  return (
    <main className="pt-24 pb-32 max-w-screen-md mx-auto px-6 space-y-10">
      <section>
        <GlobalSearchBar variant="pill" placeholder="探索节气养生与本草..." />
      </section>

      <SolarTermRecommendSection />

      <RecipeWorkshopSection variant="embedded" />

      {history.length > 0 && (
        <section>
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <div className="w-1 h-5 bg-primary rounded-full" />
              <h2 className="text-lg font-bold font-serif">历史记录</h2>
            </div>
            <button
              type="button"
              onClick={() => {
                clearSearchHistory();
                refreshHistory();
              }}
              className="text-outline hover:text-error transition-colors"
              aria-label="清空历史"
            >
              <Icons.Trash2 size={20} />
            </button>
          </div>
          <div className="flex flex-wrap gap-3">
            {history.slice(0, 8).map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => goSearch(tag)}
                className="px-4 py-2 bg-surface-container-low text-on-surface-variant rounded-full text-sm border border-outline-variant/10 hover:bg-surface-variant transition-colors flex items-center gap-2"
              >
                {tag}
                <Icons.X
                  size={12}
                  className="opacity-40"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeSearchHistoryItem(tag);
                    refreshHistory();
                  }}
                />
              </button>
            ))}
          </div>
        </section>
      )}

      <section>
        <div className="flex items-center gap-2 mb-6">
          <div className="w-1 h-5 bg-primary rounded-full" />
          <h2 className="text-lg font-bold font-serif">热门搜索</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xs font-bold text-outline tracking-widest mb-4 uppercase">本草 · 方剂</h3>
            <div className="flex flex-wrap gap-2">
              {HOT_SEARCH_TAGS.slice(0, 6).map((name, i) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => goSearch(name)}
                  className={cn(
                    'px-3 py-1 rounded-sm text-sm transition-all cursor-pointer',
                    i % 3 === 0
                      ? 'bg-secondary-container text-on-secondary-container font-bold shadow-sm'
                      : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
                  )}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xs font-bold text-outline tracking-widest mb-4 uppercase">穴位 · 知识</h3>
            <div className="flex flex-wrap gap-2">
              {['合谷穴', '经络调理', '太冲', '春季祛湿', '涌泉穴', '失眠调理'].map((name, i) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => goSearch(name)}
                  className={cn(
                    'px-3 py-1 rounded-sm text-sm transition-all cursor-pointer',
                    i % 3 === 1
                      ? 'bg-secondary-container text-on-secondary-container font-bold shadow-sm'
                      : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
                  )}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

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
