import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { CLASSIC_FORMULAS, type ClassicFormula, type FormulaRole } from '../data/classicFormulas';
import { fetchClassicFormulas } from '../data/classicFormulasLoad';
import { usePageTitle } from '../context/PageTitleContext';
import { cn } from '../lib/utils';

const ROLE_LABEL: Record<FormulaRole, string> = {
  jun: '君',
  chen: '臣',
  zuo: '佐',
  shi: '使',
};

const ROLE_BORDER: Record<FormulaRole, string> = {
  jun: 'border-secondary',
  chen: 'border-primary',
  zuo: 'border-tertiary',
  shi: 'border-outline',
};

const ROLE_BG: Record<FormulaRole, string> = {
  jun: 'bg-secondary',
  chen: 'bg-primary',
  zuo: 'bg-tertiary',
  shi: 'bg-outline',
};

const FormulaSlide: React.FC<{ formula: ClassicFormula }> = ({ formula }) => {
  return (
    <div className="px-6 pb-32 pt-2 space-y-10">
      <section className="relative">
        <div className="absolute -top-6 -right-6 w-40 h-40 bg-tertiary/10 rounded-full blur-3xl -z-10" />
        <div className="flex justify-between items-start gap-4">
          <div className="space-y-2 min-w-0">
            <span className="text-tertiary font-bold tracking-widest text-[10px] uppercase">{formula.source}</span>
            <h2 className="text-4xl font-serif font-bold text-on-surface tracking-tighter">{formula.name}</h2>
            <p className="text-on-surface-variant font-serif italic text-sm">{formula.subtitle}</p>
            <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-tertiary/10 text-tertiary text-[10px] font-bold tracking-wide">
              {formula.category}
            </span>
          </div>
          <div className="red-seal text-base shrink-0">经典</div>
        </div>
        <p className="mt-4 text-sm text-on-surface-variant font-serif leading-relaxed border-l-2 border-tertiary/30 pl-4">
          {formula.indication}
        </p>
        <p className="mt-3 text-xs text-outline font-serif">标准组成：{formula.composition}</p>
      </section>

      <section className="space-y-4">
        <SectionTitle icon={Icons.Layers} title="组方逻辑（君臣佐使）" />
        <div className="space-y-3">
          {formula.herbs.map((herb) => (
            <div
              key={`${herb.name}-${herb.role}`}
              className={cn('p-5 bg-surface-container-low rounded-xl border-l-4 shadow-sm', ROLE_BORDER[herb.role])}
            >
              <div className="flex items-center gap-3 mb-2">
                <span
                  className={cn(
                    'w-7 h-7 rounded-full text-white flex items-center justify-center font-bold text-xs',
                    ROLE_BG[herb.role]
                  )}
                >
                  {ROLE_LABEL[herb.role]}
                </span>
                <h4 className="font-bold font-serif">
                  {herb.name}
                  <span className="text-xs font-normal text-outline ml-2">{herb.dosage}</span>
                </h4>
              </div>
              <p className="text-sm text-on-surface-variant leading-relaxed font-serif mb-2">{herb.tcmAction}</p>
              <p className="text-xs text-on-surface/80 leading-relaxed bg-surface-container/60 rounded-lg p-3">
                <span className="font-bold text-tertiary mr-1">现代药理</span>
                {herb.modernPharmacology}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <SectionTitle icon={Icons.Microscope} title="现代药理分析" />
        <div className="bg-surface-container p-6 rounded-2xl relative overflow-hidden space-y-5">
          <div className="absolute inset-0 opacity-5 parchment-texture" />
          <div className="relative z-10 space-y-5">
            <p className="text-sm text-on-surface-variant font-serif leading-relaxed">{formula.pharmacology.overview}</p>

            {formula.pharmacology.mechanisms.map((block) => (
              <div key={block.title} className="space-y-2">
                <h4 className="text-sm font-bold text-on-surface font-serif flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
                  {block.title}
                </h4>
                <ul className="space-y-1.5 list-none pl-1">
                  {block.points.map((point) => (
                    <li key={point} className="flex gap-2 text-xs text-on-surface-variant leading-relaxed">
                      <span className="text-tertiary font-bold shrink-0">·</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="pt-2 border-t border-outline-variant/20 space-y-3">
              <TagGroup label="活性成分" tags={formula.pharmacology.activeCompounds} />
              <div>
                <p className="text-[10px] font-bold text-outline uppercase tracking-widest mb-2">研究要点</p>
                <ul className="space-y-1.5">
                  {formula.pharmacology.researchHighlights.map((item) => (
                    <li key={item} className="text-xs text-on-surface-variant flex gap-2">
                      <Icons.BookOpen size={12} className="text-tertiary shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[10px] font-bold text-outline uppercase tracking-widest mb-2">现代临床应用</p>
                <div className="flex flex-wrap gap-2">
                  {formula.pharmacology.modernApplications.map((app) => (
                    <span
                      key={app}
                      className="text-[10px] px-2.5 py-1 rounded-full bg-secondary/10 text-secondary font-serif"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-tertiary/5 p-6 rounded-2xl border border-tertiary/10 space-y-3">
        <div className="flex items-center gap-2">
          <Icons.FileText className="text-tertiary" size={20} />
          <h3 className="text-lg font-bold font-serif">临床医案</h3>
        </div>
        <p className="text-sm text-on-surface-variant leading-relaxed font-serif">{formula.caseStudy.summary}</p>
        <p className="text-sm text-on-surface leading-relaxed font-serif">
          <span className="font-bold text-tertiary">转归：</span>
          {formula.caseStudy.outcome}
        </p>
      </section>

      <section className="space-y-4">
        <SectionTitle icon={Icons.Flame} title="煎煮建议" />
        <div className="grid grid-cols-2 gap-3">
          <PrepCard icon={Icons.Timer} label={formula.preparation.method} sub={formula.preparation.duration} />
          <PrepCard icon={Icons.Droplets} label="加水比例" sub={formula.preparation.waterRatio} />
          <PrepCard icon={Icons.Coffee} label="服法" sub={formula.preparation.dosage} />
          <PrepCard icon={Icons.AlertCircle} label="注意事项" sub={`${formula.preparation.notes.length} 条`} />
        </div>
        <ul className="space-y-1.5">
          {formula.preparation.notes.map((note) => (
            <li key={note} className="text-xs text-on-surface-variant flex gap-2 font-serif">
              <span className="text-tertiary">·</span>
              {note}
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-error-container/10 p-5 rounded-xl border border-error/10 space-y-2">
        <div className="flex items-center gap-2 text-error">
          <Icons.ShieldAlert size={18} />
          <h3 className="text-sm font-bold font-serif">使用注意</h3>
        </div>
        <ul className="space-y-1">
          {formula.cautions.map((c) => (
            <li key={c} className="text-xs text-on-surface-variant font-serif flex gap-2">
              <span className="text-error">·</span>
              {c}
            </li>
          ))}
        </ul>
      </section>

      <p className="text-[10px] text-outline text-center leading-relaxed pb-4">
        以上内容供中医文化科普与学习参考，不构成医疗诊断或处方。用药请遵医嘱，勿自行套用。
      </p>
    </div>
  );
};

function SectionTitle({ icon: Icon, title }: { icon: React.ComponentType<{ size?: number; className?: string }>; title: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-1 h-5 bg-tertiary rounded-full" />
      <Icon className="text-tertiary" size={18} />
      <h3 className="text-lg font-bold font-serif">{title}</h3>
    </div>
  );
}

function TagGroup({ label, tags }: { label: string; tags: string[] }) {
  return (
    <div>
      <p className="text-[10px] font-bold text-outline uppercase tracking-widest mb-2">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span key={tag} className="text-[10px] px-2 py-0.5 rounded-md font-serif bg-tertiary/10 text-tertiary">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function PrepCard({
  icon: Icon,
  label,
  sub,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  sub: string;
}) {
  return (
    <div className="flex flex-col items-center text-center p-4 bg-surface-container-low rounded-xl">
      <Icon className="text-tertiary mb-2" size={22} />
      <span className="text-xs font-bold font-serif">{label}</span>
      <span className="text-[10px] text-outline mt-0.5">{sub}</span>
    </div>
  );
}

function normalizeIndex(i: number, length: number) {
  if (length <= 0) return 0;
  return ((i % length) + length) % length;
}

const FormulaDetail: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [searchParams] = useSearchParams();
  const targetId = searchParams.get('id');
  const { setOverrideTitle } = usePageTitle();
  const [formulas, setFormulas] = useState<ClassicFormula[]>(CLASSIC_FORMULAS);
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollingProgrammatically = useRef(false);
  const jumpedToId = useRef<string | null>(null);

  useEffect(() => {
    fetchClassicFormulas().then(({ formulas: items }) => {
      if (items.length > 0) setFormulas(items);
    });
  }, []);

  useEffect(() => {
    if (!targetId || jumpedToId.current === targetId) return;
    const idx = formulas.findIndex((f) => f.id === targetId);
    if (idx < 0) return;
    jumpedToId.current = targetId;
    setActiveIndex(idx);
    const root = scrollRef.current;
    if (root && root.clientWidth) {
      root.scrollTo({ left: idx * root.clientWidth, behavior: 'auto' });
    }
  }, [targetId, formulas]);

  const active = formulas[activeIndex] ?? formulas[0];
  const count = formulas.length;

  useEffect(() => {
    if (active?.name) setOverrideTitle(active.name);
    return () => setOverrideTitle(null);
  }, [active?.name, setOverrideTitle]);

  const scrollToIndex = useCallback(
    (i: number) => {
      const root = scrollRef.current;
      if (!root || count === 0) return;
      const next = normalizeIndex(i, count);
      const w = root.clientWidth;
      scrollingProgrammatically.current = true;
      setActiveIndex(next);
      root.scrollTo({ left: next * w, behavior: 'smooth' });
      window.setTimeout(() => {
        scrollingProgrammatically.current = false;
      }, 400);
    },
    [count]
  );

  const syncIndexFromScroll = useCallback(() => {
    const root = scrollRef.current;
    if (!root || count === 0 || !root.clientWidth) return;
    const next = Math.max(0, Math.min(count - 1, Math.round(root.scrollLeft / root.clientWidth)));
    setActiveIndex(next);
  }, [count]);

  useLayoutEffect(() => {
    const root = scrollRef.current;
    if (!root) return;
    const onResize = () => {
      const w = root.clientWidth;
      root.scrollTo({ left: activeIndex * w, behavior: 'auto' });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeIndex]);

  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;
    const onScroll = () => {
      if (scrollingProgrammatically.current) return;
      syncIndexFromScroll();
    };
    const onScrollEnd = () => {
      scrollingProgrammatically.current = false;
      syncIndexFromScroll();
    };
    root.addEventListener('scroll', onScroll, { passive: true });
    root.addEventListener('scrollend', onScrollEnd);
    return () => {
      root.removeEventListener('scroll', onScroll);
      root.removeEventListener('scrollend', onScrollEnd);
    };
  }, [syncIndexFromScroll]);

  if (!active) return null;

  const prevName = formulas[normalizeIndex(activeIndex - 1, count)]?.name ?? '';
  const nextName = formulas[normalizeIndex(activeIndex + 1, count)]?.name ?? '';

  return (
    <main className="pt-20 max-w-screen-md mx-auto min-h-screen w-full">
      <div className="sticky top-16 z-30 bg-background/90 backdrop-blur-md border-b border-outline-variant/10 px-4 py-3">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex - 1)}
            className="p-2 rounded-full hover:bg-surface-container-high transition-colors"
            aria-label="上一方"
          >
            <Icons.ChevronLeft size={20} />
          </button>
          <div className="text-center min-w-0 flex-1 px-2">
            <p className="text-[10px] text-outline uppercase tracking-widest">经典方剂</p>
            <p className="font-serif font-bold text-on-surface truncate">{active.name}</p>
            <p className="text-[10px] text-on-surface-variant">
              {activeIndex + 1} / {count}
            </p>
          </div>
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex + 1)}
            className="p-2 rounded-full hover:bg-surface-container-high transition-colors"
            aria-label="下一方"
          >
            <Icons.ChevronRight size={20} />
          </button>
        </div>

        <div className="flex justify-center gap-1.5 mt-3">
          {formulas.map((f, i) => (
            <button
              key={f.id}
              type="button"
              onClick={() => scrollToIndex(i)}
              className={cn(
                'h-1.5 rounded-full transition-all',
                i === activeIndex ? 'w-5 bg-tertiary' : 'w-1.5 bg-outline-variant/50 hover:bg-outline-variant'
              )}
              aria-label={`跳到${f.name}`}
            />
          ))}
        </div>

        <p className="text-[10px] text-center text-outline mt-2 font-serif">
          左右滑动切换 · 上一方 {prevName} · 下一方 {nextName}
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        ref={scrollRef}
        className="flex w-full overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth touch-pan-x"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {formulas.map((formula) => (
          <div key={formula.id} className="flex-[0_0_100%] w-full shrink-0 snap-center snap-always">
            <FormulaSlide formula={formula} />
          </div>
        ))}
      </motion.div>
    </main>
  );
};

export default FormulaDetail;
