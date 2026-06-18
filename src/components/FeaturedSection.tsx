import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { fetchTodayFeatured, getLocalTodayFeatured } from '../data/featuredArticlesLoad';
import type { FeaturedArticle } from '../data/featuredArticles';

export const FeaturedSection: React.FC = () => {
  const navigate = useNavigate();
  const [article, setArticle] = useState<FeaturedArticle>(() => getLocalTodayFeatured());

  useEffect(() => {
    fetchTodayFeatured().then(setArticle);
  }, []);

  return (
    <section className="pb-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-black font-serif tracking-tight">今日精选</h2>
        <Link to="/featured" className="text-primary text-sm font-serif italic hover:underline">
          查看往期
        </Link>
      </div>
      <article
        onClick={() => navigate(`/featured/${article.id}`)}
        className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group cursor-pointer"
      >
        <div className="h-56 relative overflow-hidden bg-surface-container">
          {article.coverUrl ? (
            <img
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              alt=""
              src={article.coverUrl}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-outline">
              <Icons.Image size={40} />
            </div>
          )}
          <div className="absolute top-4 left-4 px-3 py-1 bg-secondary-container/90 backdrop-blur-sm text-on-secondary-container rounded-sm text-xs font-serif flex items-center gap-1">
            <Icons.Palette size={14} />
            {article.category}
          </div>
        </div>
        <div className="p-6 space-y-3">
          <h3 className="text-xl font-bold font-serif leading-tight text-on-surface">{article.title}</h3>
          <p className="text-on-surface-variant text-sm line-clamp-2 font-serif opacity-80">{article.summary}</p>
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                <Icons.User size={12} className="text-primary" />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-outline font-bold">
                {article.authorName}
              </span>
            </div>
            <span className="text-[10px] text-outline">{article.readMinutes} 分钟阅读</span>
          </div>
        </div>
      </article>
    </section>
  );
};
