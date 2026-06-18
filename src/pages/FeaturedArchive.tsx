import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { fetchAllFeatured } from '../data/featuredArticlesLoad';
import type { FeaturedArticle } from '../data/featuredArticles';

const FeaturedArchive: React.FC = () => {
  const [articles, setArticles] = useState<FeaturedArticle[]>([]);

  useEffect(() => {
    fetchAllFeatured().then(setArticles);
  }, []);

  const today = articles.find((a) => a.isToday);
  const archive = articles.filter((a) => !a.isToday);

  return (
    <main className="pt-24 pb-32 px-4 max-w-screen-md mx-auto min-h-screen space-y-8">
      <section className="space-y-2">
        <Link to="/" className="inline-flex items-center gap-1 text-xs text-outline font-serif hover:text-primary">
          <Icons.ChevronLeft size={14} /> 返回时令
        </Link>
        <h1 className="text-3xl font-serif font-bold text-on-surface">往期精选</h1>
        <p className="text-sm text-on-surface-variant font-serif">节气养生 · 医理食疗 · 起居导引</p>
      </section>

      {today && (
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-primary font-serif">今日主推</h2>
          <ArticleCard article={today} highlight />
        </section>
      )}

      <section className="space-y-4">
        <h2 className="text-sm font-bold text-outline font-serif uppercase tracking-widest">往期回顾</h2>
        {archive.map((a, i) => (
          <motion.div key={a.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
            <ArticleCard article={a} />
          </motion.div>
        ))}
      </section>
    </main>
  );
};

function ArticleCard({ article, highlight }: { article: FeaturedArticle; highlight?: boolean }) {
  return (
    <Link
      to={`/featured/${article.id}`}
      className={`block rounded-2xl overflow-hidden border transition-colors ${
        highlight
          ? 'border-primary/20 bg-primary/5'
          : 'border-outline-variant/10 bg-surface-container-low hover:bg-surface-container-high'
      }`}
    >
      <div className="flex gap-0 sm:gap-4 flex-col sm:flex-row">
        <div className="sm:w-36 h-32 sm:h-auto shrink-0 bg-surface-container">
          {article.coverUrl ? (
            <img src={article.coverUrl} alt="" className="w-full h-full object-cover min-h-[8rem]" />
          ) : (
            <div className="w-full h-full min-h-[8rem] flex items-center justify-center text-outline">
              <Icons.BookOpen size={28} />
            </div>
          )}
        </div>
        <div className="p-4 space-y-2 flex-1">
          <span className="text-[10px] font-bold text-primary">{article.category}</span>
          <h3 className="font-serif font-bold text-on-surface leading-snug">{article.title}</h3>
          <p className="text-xs text-on-surface-variant line-clamp-2 font-serif">{article.summary}</p>
          <p className="text-[10px] text-outline">{article.publishedAt} · {article.readMinutes} 分钟</p>
        </div>
      </div>
    </Link>
  );
}

export default FeaturedArchive;
