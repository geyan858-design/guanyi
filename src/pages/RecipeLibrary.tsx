import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { cn } from '../lib/utils';
import { DataStatusBanner } from '../components/DataStatusBanner';
import { fallbackRecipes, fetchRecipes, type RecipeItem } from '../data/content';

const RecipeLibrary: React.FC = () => {
  const [selectedTag, setSelectedTag] = useState('全部');
  const [recipes, setRecipes] = useState<RecipeItem[]>(fallbackRecipes);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [usedFallback, setUsedFallback] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetchRecipes()
      .then((res) => {
        if (!mounted) return;
        setRecipes(res.items);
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

  const tags = ['全部', '素食', '无糖', '补气', '养颜', '安神'];
  const featured = recipes[0] ?? fallbackRecipes[0];
  const list = useMemo(() => {
    if (selectedTag === '全部') return recipes.slice(1);
    return recipes.slice(1).filter((item) => item.tag.includes(selectedTag));
  }, [recipes, selectedTag]);

  return (
    <main className="pt-24 pb-32 px-6 max-w-screen-md mx-auto min-h-screen space-y-12">
      {/* Header */}
      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-4xl font-serif font-bold text-on-surface">膳食工坊</h2>
            <p className="text-sm text-outline font-serif italic">医食同源，四季有方</p>
          </div>
          <button className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center shadow-lg">
            <Icons.Filter size={20} />
          </button>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {tags.map((tag) => (
            <button 
              key={tag} 
              onClick={() => setSelectedTag(tag)}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                selectedTag === tag ? "bg-primary text-white shadow-sm" : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high"
              )}
            >
              {tag}
            </button>
          ))}
        </div>
        {!loading && (
          <DataStatusBanner fetchError={fetchError} usedFallback={usedFallback} className="mt-4" />
        )}
      </section>

      {/* Featured Recipe */}
      <section className="relative group cursor-pointer">
        <motion.div 
          whileHover={{ scale: 1.01 }}
          className="bg-surface-container-low rounded-3xl overflow-hidden shadow-sm border border-outline-variant/10"
        >
          <div className="h-64 relative overflow-hidden">
            <img 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              alt="枸杞养生粥"
              referrerPolicy="no-referrer"
              src={featured.img}
            />
            <div className="absolute top-4 left-4 px-3 py-1 bg-primary/90 backdrop-blur-sm text-white rounded-sm text-[10px] font-bold uppercase tracking-widest">{featured.tag}</div>
          </div>
          <div className="p-8 space-y-4">
            <div className="flex justify-between items-start">
              <h3 className="text-2xl font-serif font-bold text-on-surface">{featured.name}</h3>
              <div className="flex items-center gap-1 text-secondary">
                <Icons.Flame size={16} />
                <span className="text-xs font-bold">中平</span>
              </div>
            </div>
            <p className="text-on-surface-variant font-serif leading-relaxed">
              春季养肝之佳品。枸杞滋补肝肾，菊花清肝明目，二者合用，可缓解春季眼干、头晕等症。
            </p>
            <div className="flex items-center gap-6 pt-2">
              <div className="flex items-center gap-2">
                <Icons.Timer size={16} className="text-outline" />
                <span className="text-xs text-outline font-bold">30 分钟</span>
              </div>
              <div className="flex items-center gap-2">
                <Icons.Users size={16} className="text-outline" />
                <span className="text-xs text-outline font-bold">2 人份</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Recipe Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {loading && <p className="text-sm text-outline">正在加载食谱数据...</p>}
        {!loading && list.length === 0 && <p className="text-sm text-outline">该分类下暂无食谱。</p>}
        {list.map((recipe, idx) => (
          <motion.div 
            key={recipe.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="flex flex-col gap-4 group cursor-pointer"
          >
            <div className="aspect-video rounded-2xl overflow-hidden shadow-sm">
              <img 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                alt={recipe.name}
                referrerPolicy="no-referrer"
                src={recipe.img} 
              />
            </div>
            <div>
              <span className="text-[10px] text-primary font-bold uppercase tracking-widest mb-1 block">{recipe.tag}</span>
              <h4 className="text-xl font-serif font-bold text-on-surface">{recipe.name}</h4>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Principle Spotlight */}
      <section className="bg-primary/5 p-8 rounded-3xl border border-primary/10 relative overflow-hidden">
        <div className="absolute -right-8 -top-8 text-primary/10 text-9xl font-black font-serif pointer-events-none">道</div>
        <div className="relative z-10 space-y-4">
          <h3 className="text-xl font-bold font-serif text-primary">食疗原则</h3>
          <p className="text-on-surface-variant font-serif leading-relaxed italic">
            “五谷为养，五果为助，五畜为益，五菜为充，气味合而服之，以补精益气。” ——《黄帝内经》
          </p>
        </div>
      </section>
    </main>
  );
};

export default RecipeLibrary;
