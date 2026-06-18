import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import {
  formatSolarTermRangeLabel,
  getDietGuideByIndex,
  getSolarTermByIndex,
  getSolarTermIndexForDate,
  getSolarTermRangeForDate,
  type SolarTerm,
} from '../data/solarTerms';
import { fetchSolarTermBackgrounds, getLocalSolarTermBackgroundUrl } from '../data/solarTermsLoad';
import { SolarTermDetailDialog } from './SolarTermDetailDialog';
import { getFeaturedById } from '../data/featuredArticles';

/** 有对应往期精选文章的节气（slug 前缀 → featured id） */
const TERM_FEATURED_IDS: Partial<Record<number, string>> = {
  0: 'lichun-yangqi',
  1: 'yushui-spleen',
  2: 'jingzhe-liver',
  3: 'chunfen-balance',
  4: 'qingming-outdoor',
};

function seasonLabel(index: number) {
  if (index <= 5) return '春';
  if (index <= 11) return '夏';
  if (index <= 17) return '秋';
  return '冬';
}

function buildRecommendTitle(term: SolarTerm): string {
  const dietHead = getDietGuideByIndex(term.index)[0]?.split('：')[0]?.trim();
  if (dietHead) return `${term.name} · ${dietHead}`;
  return `${term.name}养生指南`;
}

function buildRecommendSummary(term: SolarTerm): string {
  const diet = getDietGuideByIndex(term.index)[0];
  if (diet) return `${term.wellness} ${diet.includes('：') ? diet.split('：').slice(1).join('：') : diet}`;
  return term.wellness;
}

export const SolarTermRecommendSection: React.FC = () => {
  const todayIndex = getSolarTermIndexForDate();
  const term = getSolarTermByIndex(todayIndex);
  const rangeLabel = formatSolarTermRangeLabel(getSolarTermRangeForDate());
  const featuredId = TERM_FEATURED_IDS[todayIndex];
  const featuredArticle = featuredId ? getFeaturedById(featuredId) : undefined;

  const [detailOpen, setDetailOpen] = useState(false);
  const [backgroundUrl, setBackgroundUrl] = useState<string | null>(() =>
    getLocalSolarTermBackgroundUrl(todayIndex)
  );

  useEffect(() => {
    fetchSolarTermBackgrounds().then(({ backgrounds }) => {
      const url = backgrounds[todayIndex];
      if (url) setBackgroundUrl(url);
    });
  }, [todayIndex]);

  return (
    <>
      <section>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-5 bg-primary rounded-full" />
          <h2 className="text-lg font-bold font-serif">节气推荐</h2>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          onClick={() => setDetailOpen(true)}
          className="w-full text-left relative overflow-hidden rounded-xl bg-surface-container p-6 group cursor-pointer border border-outline-variant/10"
        >
          {backgroundUrl && (
            <div className="absolute inset-0 z-0 opacity-25">
              <img className="w-full h-full object-cover" alt="" src={backgroundUrl} />
            </div>
          )}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-30 transform translate-x-6 -translate-y-6 group-hover:scale-110 transition-transform duration-700 overflow-hidden rounded-full">
            {backgroundUrl ? (
              <img className="w-full h-full object-cover" alt="" src={backgroundUrl} />
            ) : (
              <div className="w-full h-full bg-primary/10" />
            )}
          </div>

          <div className="relative z-10">
            <span className="text-xs text-primary font-bold tracking-widest uppercase mb-2 block">
              {seasonLabel(todayIndex)}季 · {term.name} · {rangeLabel}
            </span>
            <h3 className="text-2xl font-bold mb-2 font-serif text-on-surface">{buildRecommendTitle(term)}</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed max-w-[85%] line-clamp-3 font-serif">
              {buildRecommendSummary(term)}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <span className="flex items-center text-primary text-sm font-bold">
                立即探索 <Icons.ArrowRight className="ml-1" size={16} />
              </span>
              {featuredArticle && (
                <Link
                  to={`/featured/${featuredArticle.id}`}
                  onClick={(e) => e.stopPropagation()}
                  className="text-xs text-outline font-serif hover:text-primary underline underline-offset-2"
                >
                  阅读「{featuredArticle.title}」
                </Link>
              )}
            </div>
          </div>
        </motion.button>

        <p className="text-[10px] text-outline font-serif mt-2 px-1">
          与首页「二十四节气」同步，当前为 {term.name}（{rangeLabel}）
        </p>
      </section>

      <SolarTermDetailDialog open={detailOpen} term={term} onClose={() => setDetailOpen(false)} />
    </>
  );
};
