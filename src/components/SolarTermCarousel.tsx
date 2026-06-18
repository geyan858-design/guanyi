import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import {
  formatSolarTermRangeLabel,
  getSolarTermByIndex,
  getSolarTermIndexForDate,
  getSolarTermRangeByIndex,
  getSolarTermRangeForDate,
  SOLAR_TERMS_ORDER,
  type SolarTerm,
} from '../data/solarTerms';
import { fetchSolarTermBackgrounds, getLocalSolarTermBackgroundUrl } from '../data/solarTermsLoad';
import { SolarTermDetailDialog } from './SolarTermDetailDialog';
import { cn } from '../lib/utils';

const FALLBACK_BG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBwV2drnDhyDHKEzTaaAyrHIdp7tnXmirnKdP-uEUqTyYDpepHkd2JZ_iWUsA8kbJOrJcBvFGQQ8dkqnTHdEspf1AKQORShBpHNHazHRZZO0Y3APBC2LTit1Zu4fGAQ3Q8ygu7PPvMbo7CX3CB76eYJPddLnMKiCJC4QYh9-COmwOEfYAPFIZYlj79Gt1WYZYuboylWh5Wwp53JwUE3eqhPa24TmS-fUUPqPEXNkQa5Z5SFKFabJIFbmNsASMPOGrRyUNXwvles4Mmn';

function seasonBadge(index: number) {
  if (index <= 5) return { label: '春', className: 'bg-primary text-white' };
  if (index <= 11) return { label: '夏', className: 'bg-secondary text-white' };
  if (index <= 17) return { label: '秋', className: 'bg-tertiary text-white' };
  return { label: '冬', className: 'bg-on-primary-container/90 text-background' };
}

function formatToday(d = new Date()) {
  try {
    return d.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' });
  } catch {
    return d.toISOString().slice(0, 10);
  }
}

export const SolarTermCarousel: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const todayIndex = getSolarTermIndexForDate();
  const todayRangeLabel = formatSolarTermRangeLabel(getSolarTermRangeForDate());
  const [activeIndex, setActiveIndex] = useState(todayIndex);
  const [detail, setDetail] = useState<SolarTerm | null>(null);
  const [backgrounds, setBackgrounds] = useState<Record<number, string | null>>(() => {
    const initial: Record<number, string | null> = {};
    for (const term of SOLAR_TERMS_ORDER) {
      initial[term.index] = getLocalSolarTermBackgroundUrl(term.index);
    }
    return initial;
  });

  useEffect(() => {
    fetchSolarTermBackgrounds().then(({ backgrounds: urls }) => setBackgrounds(urls));
  }, []);

  const scrollToIndex = useCallback((i: number) => {
    const root = scrollRef.current;
    if (!root) return;
    const w = root.clientWidth;
    const normalized = ((i % 24) + 24) % 24;
    root.scrollTo({ left: normalized * w, behavior: 'smooth' });
  }, []);

  useLayoutEffect(() => {
    const root = scrollRef.current;
    if (!root) return;
    const w = root.clientWidth;
    root.scrollTo({ left: todayIndex * w, behavior: 'auto' });
    setActiveIndex(todayIndex);
  }, [todayIndex]);

  const onScroll = () => {
    const root = scrollRef.current;
    if (!root || !root.clientWidth) return;
    const i = Math.round(root.scrollLeft / root.clientWidth);
    setActiveIndex(Math.max(0, Math.min(23, i)));
  };

  const nextName = getSolarTermByIndex((activeIndex + 1) % 24).name;

  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-3"
      >
        <div className="flex justify-between items-center px-1">
          <span className="text-[10px] font-bold text-outline uppercase tracking-widest">二十四节气</span>
          <span className="text-[10px] text-on-surface-variant font-serif">{formatToday()}</span>
        </div>

        <div
          ref={scrollRef}
          onScroll={onScroll}
          className={cn(
            'flex overflow-x-auto snap-x snap-mandatory no-scrollbar rounded-xl h-64 shadow-sm',
            'scroll-smooth touch-pan-x'
          )}
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {SOLAR_TERMS_ORDER.map((term) => {
            const badge = seasonBadge(term.index);
            const chip = term.wellness.slice(0, 8) + (term.wellness.length > 8 ? '…' : '');
            const rangeLabel = formatSolarTermRangeLabel(getSolarTermRangeByIndex(term.index));
            return (
              <div
                key={term.name}
                className="min-w-full shrink-0 snap-center snap-always h-64 relative overflow-hidden bg-surface-container-low flex items-center justify-between p-8 group"
              >
                <div className="absolute inset-0 z-0 opacity-40">
                  <img
                    className="w-full h-full object-cover"
                    alt=""
                    referrerPolicy="no-referrer"
                    src={backgrounds[term.index] ?? FALLBACK_BG}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setDetail(term)}
                  className="absolute inset-0 z-[5] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-xl"
                  aria-label={`查看${term.name}介绍`}
                />
                <div className="relative z-10 flex flex-col justify-between h-full text-left pointer-events-none">
                  <div>
                    <span className={cn('inline-block px-2.5 py-1 rounded-full text-[10px] tracking-widest font-bold mb-2', badge.className)}>
                      {badge.label}季 · {chip}
                    </span>
                    <p className="text-[11px] text-on-surface/80 font-serif mb-1">{rangeLabel}</p>
                    <p className="text-on-surface-variant font-serif text-sm max-w-[14rem] line-clamp-2">{term.meaning}</p>
                  </div>
                  <div className="flex items-center gap-2 text-primary text-xs opacity-80 pointer-events-auto">
                    <button
                      type="button"
                      className="p-1 rounded-full hover:bg-primary/10 transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        scrollToIndex(activeIndex - 1);
                      }}
                      aria-label="上一节气"
                    >
                      <Icons.ChevronLeft size={16} />
                    </button>
                    <span className="font-serif">
                      左右滑动 · 下节 <span className="font-bold">{nextName}</span>
                    </span>
                    <button
                      type="button"
                      className="p-1 rounded-full hover:bg-primary/10 transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        scrollToIndex(activeIndex + 1);
                      }}
                      aria-label="下一节气"
                    >
                      <Icons.ChevronRight size={16} />
                    </button>
                  </div>
                </div>
                <div className="relative z-10 vertical-text font-black text-6xl text-on-surface tracking-tighter opacity-90 font-serif pointer-events-none">
                  {term.name}
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-center text-primary font-serif">
          今日日期对应节气：{getSolarTermByIndex(todayIndex).name}（{todayRangeLabel}）
        </p>

        <div className="flex justify-center gap-1.5 px-2">
          {SOLAR_TERMS_ORDER.map((t) => (
            <button
              key={t.name}
              type="button"
              onClick={() => scrollToIndex(t.index)}
              className={cn(
                'h-1.5 rounded-full transition-all',
                t.index === activeIndex ? 'w-5 bg-primary' : 'w-1.5 bg-outline-variant/50 hover:bg-outline-variant'
              )}
              aria-label={`跳到${t.name}`}
            />
          ))}
        </div>

        <p className="text-[10px] text-center text-outline px-2 leading-relaxed">
          顺序为立春→雨水→…→大寒。交节日期参考公历表（2025–2028），与天文台精确时刻或有数日差异；点击卡片区域查看该节气知识。
        </p>
      </motion.section>

      <SolarTermDetailDialog open={Boolean(detail)} term={detail} onClose={() => setDetail(null)} />
    </>
  );
};
