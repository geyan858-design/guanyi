import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { cn } from '../lib/utils';
import { DataStatusBanner } from './DataStatusBanner';
import { fallbackRecipes, fetchRecipes, type RecipeItem } from '../data/content';
import { resolveRecipeImageUrl } from '../data/recipesCatalog';

const TAGS = ['全部', '素食', '无糖', '补气', '养颜', '安神'];

type Props = {
  /** embedded：探索页内嵌；full：独立全页 */
  variant?: 'embedded' | 'full';
};

export const RecipeWorkshopSection: React.FC<Props> = ({ variant = 'embedded' }) => {
  const isFull = variant === 'full';
  const [selectedTag, setSelectedTag] = useState('全部');
  const [recipes, setRecipes] = useState<RecipeItem[]>(fallbackRecipes);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [usedFallback, setUsedFallback] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchRecipes()
      .then((res) => {
        if (res.items.length) setRecipes(res.items);
        setFetchError(res.fetchError);
        setUsedFallback(res.usedFallback);
      })
      .finally(() => setLoading(false));
  }, []);

  const featured = recipes[0] ?? fallbackRecipes[0];
  const list = useMemo(() => {
    const rest = recipes.slice(1);
    const filtered =
      selectedTag === '全部'
        ? rest
        : rest.filter((item) => item.tags.includes(selectedTag) || item.tag.includes(selectedTag));
    return isFull ? filtered : filtered.slice(0, 4);
  }, [recipes, selectedTag, isFull]);

  return (
    <section className={cn('space-y-4', isFull && 'space-y-12')}>
      <div className={cn('space-y-4', isFull && 'space-y-4')}>
        {isFull ? (
          <div>
            <h2 className="text-4xl font-serif font-bold text-on-surface">膳食工坊</h2>
            <p className="text-sm text-outline font-serif italic">医食同源，四季有方</p>
          </div>
        ) : (
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-1 h-5 bg-primary rounded-full" />
              <h2 className="text-lg font-bold font-serif">膳食工坊</h2>
            </div>
            <Link to="/recipes" className="text-primary text-sm font-serif italic hover:underline">
              查看全部
            </Link>
          </div>
        )}

        {!isFull && (
          <p className="text-sm text-on-surface-variant font-serif leading-relaxed">医食同源，四季有方</p>
        )}

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className={cn(
                'px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all',
                isFull ? 'px-5 py-2' : 'text-xs',
                selectedTag === tag
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
              )}
            >
              {tag}
            </button>
          ))}
        </div>

        {!loading && isFull && (
          <DataStatusBanner fetchError={fetchError} usedFallback={usedFallback} className="mt-2" />
        )}
      </div>

      <Link to={`/recipes/${featured.slug}`} className="block relative group">
        <motion.div
          whileHover={{ scale: 1.01 }}
          className={cn(
            'bg-surface-container-low overflow-hidden shadow-sm border border-outline-variant/10',
            isFull ? 'rounded-3xl' : 'rounded-xl'
          )}
        >
          <div
            className={cn(
              'relative overflow-hidden bg-surface-container',
              isFull ? 'h-64' : 'h-40'
            )}
          >
            <RecipeImage slug={featured.slug} src={featured.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute top-3 left-3 px-2.5 py-0.5 bg-primary/90 backdrop-blur-sm text-white rounded-sm text-[10px] font-bold uppercase tracking-widest">
              {featured.tag}
            </div>
          </div>
          <div className={cn('space-y-2', isFull ? 'p-8 space-y-4' : 'p-4')}>
            <div className="flex justify-between items-start gap-2">
              <h3
                className={cn(
                  'font-serif font-bold text-on-surface',
                  isFull ? 'text-2xl' : 'text-lg leading-snug'
                )}
              >
                {featured.name}
              </h3>
              <div className="flex items-center gap-1 text-secondary shrink-0">
                <Icons.Flame size={14} />
                <span className="text-[10px] font-bold">{featured.nature}</span>
              </div>
            </div>
            <p
              className={cn(
                'text-on-surface-variant font-serif leading-relaxed',
                isFull ? 'text-base' : 'text-sm line-clamp-2'
              )}
            >
              {featured.summary || featured.description}
            </p>
            <div className="flex items-center gap-4 pt-1">
              <span className="flex items-center gap-1 text-[10px] text-outline font-bold">
                <Icons.Timer size={12} /> {featured.durationMinutes} 分钟
              </span>
              <span className="flex items-center gap-1 text-[10px] text-outline font-bold">
                <Icons.Users size={12} /> {featured.servings}
              </span>
            </div>
          </div>
        </motion.div>
      </Link>

      {isFull ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {loading && <p className="text-sm text-outline col-span-full">正在同步食谱…</p>}
          {!loading && list.length === 0 && (
            <p className="text-sm text-outline col-span-full">该分类下暂无食谱。</p>
          )}
          {list.map((recipe, idx) => (
            <div key={recipe.slug}>
              <RecipeCard recipe={recipe} idx={idx} layout="grid" />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {loading && <p className="text-sm text-outline">正在同步食谱…</p>}
          {!loading && list.length === 0 && <p className="text-sm text-outline">该分类下暂无食谱。</p>}
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
            {list.map((recipe, idx) => (
              <div key={recipe.slug} className="shrink-0 w-36">
                <RecipeCard recipe={recipe} idx={idx} layout="scroll" />
              </div>
            ))}
          </div>
        </div>
      )}

      {isFull && (
        <div className="bg-primary/5 p-8 rounded-3xl border border-primary/10 relative overflow-hidden">
          <div className="absolute -right-8 -top-8 text-primary/10 text-9xl font-black font-serif pointer-events-none">
            道
          </div>
          <div className="relative z-10 space-y-4">
            <h3 className="text-xl font-bold font-serif text-primary">食疗原则</h3>
            <p className="text-on-surface-variant font-serif leading-relaxed italic">
              「五谷为养，五果为助，五畜为益，五菜为充，气味合而服之，以补精益气。」 ——《黄帝内经》
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

function RecipeCard({
  recipe,
  layout,
}: {
  recipe: RecipeItem;
  idx: number;
  layout: 'grid' | 'scroll';
}) {
  const isScroll = layout === 'scroll';

  return (
    <motion.div initial={false} animate={{ opacity: 1 }}>
      <Link to={`/recipes/${recipe.slug}`} className={cn('group block', !isScroll && 'flex flex-col gap-4')}>
        <div
          className={cn(
            'overflow-hidden shadow-sm bg-surface-container',
            isScroll ? 'aspect-square rounded-xl mb-2' : 'aspect-video rounded-2xl'
          )}
        >
          <RecipeImage
            slug={recipe.slug}
            src={recipe.img}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </div>
        <div>
          <div className="flex flex-wrap gap-1 mb-0.5">
            {recipe.tags.slice(0, isScroll ? 1 : undefined).map((t) => (
              <span
                key={t}
                className="text-[10px] text-primary font-bold uppercase tracking-widest"
              >
                {t}
              </span>
            ))}
          </div>
          <h4
            className={cn(
              'font-serif font-bold text-on-surface',
              isScroll ? 'text-sm leading-snug line-clamp-2' : 'text-xl'
            )}
          >
            {recipe.name}
          </h4>
          {!isScroll && (
            <p className="text-xs text-outline font-serif mt-1 line-clamp-2">{recipe.summary}</p>
          )}
        </div>
      </Link>
    </motion.div>
  );
}

function RecipeImage({ slug, src, className }: { slug: string; src: string; className?: string }) {
  const fallback = resolveRecipeImageUrl(slug);
  const [current, setCurrent] = useState(src || fallback);

  useEffect(() => {
    setCurrent(src || fallback);
  }, [src, fallback]);

  return (
    <img
      className={className}
      alt=""
      src={current}
      onError={() => {
        if (current !== fallback) setCurrent(fallback);
      }}
    />
  );
}
