import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { cn } from '../lib/utils';
import { GlobalSearchBar } from '../components/GlobalSearchBar';
import {
  HOT_SEARCH_TAGS,
  SEARCH_KIND_LABEL,
  SEARCH_KIND_ORDER,
  clearSearchHistory,
  groupResultsByKind,
  readSearchHistory,
  refreshSearchIndex,
  removeSearchHistoryItem,
  searchLocal,
  type SearchResult,
  type SearchResultKind,
} from '../data/globalSearch';

const KIND_ICONS: Partial<Record<SearchResultKind, keyof typeof Icons>> = {
  herb: 'Leaf',
  recipe: 'UtensilsCrossed',
  article: 'Newspaper',
  formula: 'BookOpen',
  'doctor-tip': 'Sparkles',
  message: 'MessageSquare',
  medicine: 'Package',
  'solar-term': 'Sun',
  meridian: 'Accessibility',
  practice: 'Activity',
};

const Search: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const q = searchParams.get('q') ?? '';
  const [history, setHistory] = useState<string[]>(() => readSearchHistory());
  const [syncing, setSyncing] = useState(false);
  const [indexReady, setIndexReady] = useState(false);

  useEffect(() => {
    setSyncing(true);
    refreshSearchIndex()
      .then(() => setIndexReady(true))
      .finally(() => setSyncing(false));
  }, []);

  const results = useMemo(() => searchLocal(q), [q, indexReady]);
  const grouped = useMemo(() => groupResultsByKind(results), [results]);

  const refreshHistory = () => setHistory(readSearchHistory());

  const goSearch = (term: string) => {
    navigate(`/search?q=${encodeURIComponent(term)}`);
  };

  return (
    <main className="pt-24 pb-32 px-4 max-w-screen-md mx-auto min-h-screen space-y-8">
      <GlobalSearchBar defaultQuery={q} autoFocus variant="pill" />

      <Link
        to="/ai"
        className="flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/5 border border-primary/15 hover:border-primary/30 transition-colors group"
      >
        <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center shrink-0">
          <Icons.Sparkles className="text-primary" size={20} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-serif font-bold text-on-surface group-hover:text-primary transition-colors">AI 养生顾问</p>
          <p className="text-xs text-outline font-serif">联网问答 · 节气、食疗、方剂科普（Kimi）</p>
        </div>
        <Icons.ChevronRight className="text-outline group-hover:text-primary shrink-0" size={20} />
      </Link>

      {syncing && q && (
        <p className="text-xs text-outline font-serif text-center">正在同步最新内容…</p>
      )}

      {!q && (
        <>
          {history.length > 0 && (
            <section>
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-1 h-5 bg-primary rounded-full" />
                  <h2 className="text-lg font-bold font-serif">搜索历史</h2>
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
                  <Icons.Trash2 size={18} />
                </button>
              </div>
              <div className="flex flex-wrap gap-3">
                {history.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => goSearch(tag)}
                    className="px-4 py-2 bg-surface-container-low text-on-surface-variant rounded-full text-sm border border-outline-variant/10 hover:bg-surface-container-high transition-colors flex items-center gap-2"
                  >
                    {tag}
                    <Icons.X
                      size={12}
                      className="opacity-40 hover:opacity-100"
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
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-5 bg-primary rounded-full" />
              <h2 className="text-lg font-bold font-serif">热门搜索</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {HOT_SEARCH_TAGS.map((tag, i) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => goSearch(tag)}
                  className={cn(
                    'px-3 py-1 rounded-sm text-sm transition-all',
                    i < 2
                      ? 'bg-secondary-container text-on-secondary-container font-bold shadow-sm'
                      : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
                  )}
                >
                  {tag}
                </button>
              ))}
            </div>
          </section>

          <section className="text-center py-8 space-y-2 opacity-70">
            <Icons.Search className="mx-auto text-outline" size={32} />
            <p className="text-sm text-outline font-serif">输入关键词搜索本草、方剂、食谱、节气与养生内容</p>
          </section>
        </>
      )}

      {q && results.length === 0 && !syncing && (
        <section className="text-center py-12 space-y-4">
          <Icons.SearchX className="mx-auto text-outline" size={40} />
          <p className="font-serif text-on-surface">未找到「{q}」相关内容</p>
          <p className="text-sm text-outline font-serif">试试更短的关键词，如「人参」「养肝」「四君子」</p>
          <Link
            to={`/ai?q=${encodeURIComponent(q)}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-white text-sm font-bold font-serif hover:opacity-90"
          >
            <Icons.Sparkles size={16} />
            向 AI 顾问提问
          </Link>
        </section>
      )}

      {q && results.length > 0 && (
        <section className="space-y-8">
          <p className="text-sm text-outline font-serif">
            共 {results.length} 条结果
          </p>
          {SEARCH_KIND_ORDER.map((kind) => {
            const items: SearchResult[] = grouped[kind] ?? [];
            if (!items.length) return null;
            return (
              <div key={kind}>
                <h3 className="text-xs font-bold text-outline tracking-widest uppercase mb-3 flex items-center gap-2">
                  {KIND_ICONS[kind] && React.createElement(Icons[KIND_ICONS[kind]!], { size: 14, className: 'text-primary' })}
                  {SEARCH_KIND_LABEL[kind]}
                  <span className="text-outline/60 font-normal">({items.length})</span>
                </h3>
                <div className="space-y-2">
                  {items.map((item) => (
                    <div key={`${item.kind}-${item.id}`}>
                      <SearchResultRow item={item} query={q} />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      )}
    </main>
  );
};

function SearchResultRow({ item, query }: { item: SearchResult; query: string }) {
  return (
    <Link
      to={item.path}
      className="flex items-start gap-3 p-4 bg-surface-container-low rounded-xl border border-outline-variant/10 hover:bg-surface-container-high hover:border-primary/20 transition-colors group"
    >
      <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center shrink-0 shadow-sm">
        {KIND_ICONS[item.kind] ? (
          React.createElement(Icons[KIND_ICONS[item.kind]!], { size: 18, className: 'text-primary' })
        ) : (
          <Icons.Circle size={18} className="text-primary" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-serif font-bold text-on-surface group-hover:text-primary transition-colors truncate">
          <Highlight text={item.title} query={query} />
        </p>
        {item.subtitle && (
          <p className="text-xs text-outline mt-0.5 line-clamp-2 font-serif">{item.subtitle}</p>
        )}
      </div>
      <Icons.ChevronRight size={18} className="text-outline shrink-0 mt-1 group-hover:text-primary transition-colors" />
    </Link>
  );
}

function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const lower = text.toLowerCase();
  const idx = lower.indexOf(q.toLowerCase());
  if (idx < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-primary/20 text-primary rounded px-0.5">{text.slice(idx, idx + q.length)}</mark>
      {text.slice(idx + q.length)}
    </>
  );
}

export default Search;
