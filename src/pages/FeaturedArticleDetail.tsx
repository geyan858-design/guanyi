import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { fetchFeaturedById } from '../data/featuredArticlesLoad';
import { getFeaturedById, type FeaturedArticle } from '../data/featuredArticles';

function renderContent(content: string) {
  return content.split('\n\n').map((block) => {
    const trimmed = block.trim();
    if (!trimmed) return null;
    if (trimmed.startsWith('## ')) {
      return (
        <h2 key={trimmed} className="text-lg font-bold font-serif text-on-surface mt-6 mb-2">
          {trimmed.replace(/^##\s*/, '')}
        </h2>
      );
    }
    if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
      return (
        <p key={trimmed} className="font-bold text-on-surface font-serif">
          {trimmed.replace(/\*\*/g, '')}
        </p>
      );
    }
    if (trimmed.startsWith('- ')) {
      const items = trimmed.split('\n').filter((l) => l.startsWith('- '));
      return (
        <ul key={trimmed.slice(0, 20)} className="list-none space-y-1.5 pl-1">
          {items.map((item) => (
            <li key={item} className="flex gap-2 text-sm font-serif text-on-surface-variant">
              <span className="text-primary">·</span>
              <span>{item.replace(/^-\s*/, '')}</span>
            </li>
          ))}
        </ul>
      );
    }
    if (trimmed.startsWith('---')) {
      return <hr key={trimmed} className="border-outline-variant/20 my-6" />;
    }
    if (trimmed.startsWith('*') && trimmed.endsWith('*')) {
      return (
        <p key={trimmed} className="text-sm italic text-outline font-serif text-center">
          {trimmed.replace(/^\*|\*$/g, '')}
        </p>
      );
    }
    return (
      <p key={trimmed.slice(0, 40)} className="text-sm font-serif text-on-surface-variant leading-relaxed">
        {trimmed.replace(/\*\*(.+?)\*\*/g, '$1')}
      </p>
    );
  });
}

const FeaturedArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<FeaturedArticle | null>(() => (id ? getFeaturedById(id) ?? null : null));

  useEffect(() => {
    if (!id) return;
    fetchFeaturedById(id).then((a) => {
      if (a) setArticle(a);
    });
  }, [id]);

  if (!article) {
    return (
      <main className="pt-24 px-4 text-center font-serif text-outline">
        <p>未找到文章</p>
        <Link to="/featured" className="text-primary text-sm">
          返回往期
        </Link>
      </main>
    );
  }

  return (
    <main className="pt-20 pb-32 max-w-screen-md mx-auto min-h-screen">
      {article.coverUrl && (
        <div className="h-52 sm:h-64 overflow-hidden">
          <img src={article.coverUrl} alt="" className="w-full h-full object-cover" />
        </div>
      )}
      <div className="px-4 pt-6 space-y-6">
        <Link to="/featured" className="inline-flex items-center gap-1 text-xs text-outline font-serif hover:text-primary">
          <Icons.ChevronLeft size={14} /> 往期精选
        </Link>
        <header className="space-y-3">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold">
            {article.category}
          </span>
          <h1 className="text-2xl font-serif font-bold text-on-surface leading-snug">{article.title}</h1>
          <p className="text-sm text-primary/90 font-serif italic">{article.subtitle}</p>
          <p className="text-xs text-outline font-serif">
            {article.authorName} · {article.authorTitle} · {article.readMinutes} 分钟 · {article.publishedAt}
          </p>
        </header>
        <article className="space-y-4">{renderContent(article.content)}</article>
        <p className="text-[10px] text-outline text-center font-serif pt-8">
          仅供养生文化科普参考，不构成医疗建议。
        </p>
      </div>
    </main>
  );
};

export default FeaturedArticleDetail;
