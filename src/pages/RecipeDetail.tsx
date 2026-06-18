import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { fallbackRecipes, fetchRecipes, type RecipeItem } from '../data/content';
import { getRecipeBySlug } from '../data/recipesCatalog';

const RecipeDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [recipe, setRecipe] = useState<RecipeItem | null>(() => {
    if (!slug) return null;
    const local = getRecipeBySlug(slug);
    return local ? { ...local, id: local.id, slug: local.slug, tags: local.tags } : null;
  });

  useEffect(() => {
    if (!slug) return;
    const local = getRecipeBySlug(slug);
    if (local) {
      setRecipe({
        id: local.id,
        slug: local.slug,
        name: local.name,
        tag: local.tag,
        tags: local.tags,
        img: local.img,
        summary: local.summary,
        description: local.description,
        ingredients: local.ingredients,
        steps: local.steps,
        durationMinutes: local.durationMinutes,
        servings: local.servings,
        nature: local.nature,
      });
    }
    fetchRecipes().then(({ items }) => {
      const hit = items.find((r) => r.slug === slug || r.id === slug);
      if (hit) setRecipe(hit);
    });
  }, [slug]);

  if (!recipe) {
    return (
      <main className="pt-24 px-4 text-center font-serif">
        <p className="text-outline">未找到该食谱</p>
        <Link to="/discovery" className="text-primary text-sm">
          返回探索
        </Link>
      </main>
    );
  }

  return (
    <main className="pt-20 pb-32 max-w-screen-md mx-auto min-h-screen">
      <div className="h-56 sm:h-72 overflow-hidden bg-surface-container">
        <img src={recipe.img} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="px-4 pt-6 space-y-6">
        <Link to="/discovery" className="inline-flex items-center gap-1 text-xs text-outline font-serif hover:text-primary">
          <Icons.ChevronLeft size={14} /> 探索 · 膳食工坊
        </Link>
        <header className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {recipe.tags.map((t) => (
              <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-bold">
                {t}
              </span>
            ))}
          </div>
          <h1 className="text-2xl font-serif font-bold text-on-surface">{recipe.name}</h1>
          <p className="text-sm text-on-surface-variant font-serif leading-relaxed">{recipe.description}</p>
          <div className="flex gap-4 text-xs text-outline font-bold">
            <span className="flex items-center gap-1">
              <Icons.Flame size={14} className="text-secondary" /> {recipe.nature}
            </span>
            <span className="flex items-center gap-1">
              <Icons.Timer size={14} /> {recipe.durationMinutes} 分钟
            </span>
            <span className="flex items-center gap-1">
              <Icons.Users size={14} /> {recipe.servings}
            </span>
          </div>
        </header>

        <section className="space-y-3">
          <h2 className="font-serif font-bold text-lg text-on-surface">食材</h2>
          <ul className="space-y-1.5">
            {recipe.ingredients.map((item) => (
              <li key={item} className="text-sm font-serif text-on-surface-variant flex gap-2">
                <span className="text-primary">·</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif font-bold text-lg text-on-surface">步骤</h2>
          <ol className="space-y-3 list-none">
            {recipe.steps.map((step, i) => (
              <li key={step} className="flex gap-3 text-sm font-serif text-on-surface-variant leading-relaxed">
                <span className="shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  );
};

export default RecipeDetail;
