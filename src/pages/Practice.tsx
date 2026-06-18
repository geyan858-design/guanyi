import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { DataStatusBanner } from '../components/DataStatusBanner';
import { LocalOnlyHint } from '../components/LocalOnlyHint';
import { readPracticeStatus, setPracticeStatus } from '../data/userActions';
import {
  fetchPracticeCenter,
  getLocalPracticeCenter,
  type PracticeCenterData,
} from '../data/practiceCenterLoad';
import {
  formatSolarTermRangeLabel,
  getSolarTermByIndex,
  getSolarTermIndexForDate,
  getSolarTermRangeForDate,
} from '../data/solarTerms';
import type { PracticeBlock, PracticeSeasonalSpecial, PracticeTaskDef } from '../data/practiceCenter';
import { cn } from '../lib/utils';

function BlockIcon({ period }: { period: PracticeBlock['period'] }) {
  if (period === 'morning') return <Icons.Sun className="text-primary" size={20} />;
  if (period === 'noon') return <Icons.Moon className="text-outline" size={20} />;
  return <Icons.Footprints className="text-outline" size={20} />;
}

const Practice: React.FC = () => {
  const todayIndex = getSolarTermIndexForDate();
  const todayTerm = getSolarTermByIndex(todayIndex);
  const rangeLabel = formatSolarTermRangeLabel(getSolarTermRangeForDate());

  const [center, setCenter] = useState<PracticeCenterData>(() => getLocalPracticeCenter(todayIndex));
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [usedFallback, setUsedFallback] = useState(true);
  const [doneMap, setDoneMap] = useState<Record<string, boolean>>({});
  const [seasonalOpen, setSeasonalOpen] = useState(false);

  useEffect(() => {
    setDoneMap(readPracticeStatus());
  }, []);

  useEffect(() => {
    let mounted = true;
    fetchPracticeCenter(todayIndex)
      .then((res) => {
        if (!mounted) return;
        setCenter(res.data);
        setFetchError(res.fetchError);
        setUsedFallback(res.usedFallback);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [todayIndex]);

  const toggleTask = async (task: PracticeTaskDef) => {
    const next = !doneMap[task.id];
    setDoneMap({ ...doneMap, [task.id]: next });
    await setPracticeStatus(task.id, task.title, next);
  };

  const doneCount = center.tasks.filter((t) => doneMap[t.id]).length;

  return (
    <main className="pt-24 px-6 max-w-2xl mx-auto relative pb-32">
      <section className="mb-12 relative">
        <div className="absolute -top-8 -left-4 text-primary/5 text-8xl font-black pointer-events-none select-none font-serif">
          {todayTerm.name}
        </div>
        <h2 className="text-4xl font-black text-on-surface tracking-tighter mb-2 font-serif">养生实践中心</h2>
        <p className="text-on-surface-variant font-serif italic">
          子午流注 · 今日任务 · {todayTerm.name}（{rangeLabel}）
        </p>
        <p className="text-xs text-outline font-serif mt-2">
          已完成 {doneCount} / {center.tasks.length} 项
        </p>
        {!loading && (
          <DataStatusBanner fetchError={fetchError} usedFallback={usedFallback} className="mt-6" />
        )}
        <LocalOnlyHint className="mt-4" />
      </section>

      <div className="relative flex">
        <div className="absolute left-6 top-0 bottom-0 w-[1px] bg-outline-variant/30 ml-[2px]" />
        <div className="flex-1 space-y-16 relative">
          {center.blocks.map((block, blockIdx) => (
            <React.Fragment key={block.blockKey}>
              <div
                className={cn(
                  'flex gap-8 group',
                  block.period !== 'morning' && 'opacity-70 hover:opacity-100 transition-opacity'
                )}
              >
                <div className="relative z-10">
                  <div
                    className={cn(
                      'w-4 h-4 rounded-full transition-transform duration-500 group-hover:scale-125',
                      block.period === 'morning'
                        ? 'bg-primary ring-4 ring-primary/20 shadow-[0_0_15px_rgba(68,102,74,0.4)]'
                        : 'bg-outline-variant'
                    )}
                  />
                  <div
                    className={cn(
                      'absolute -left-16 top-0 text-sm font-bold text-right w-12 font-serif',
                      block.period === 'morning' ? 'text-primary' : 'text-outline'
                    )}
                  >
                    {block.hourLabel}
                    <br />
                    <span className="text-[10px] font-normal opacity-60">{block.hourRange}</span>
                  </div>
                </div>
                <div className="flex-1 -mt-2">
                  <motion.div
                    whileHover={{ y: -2 }}
                    className={cn(
                      'p-6 rounded-xl shadow-sm border border-outline-variant/5 hover:shadow-md transition-shadow relative overflow-hidden',
                      block.period === 'morning' ? 'bg-white' : 'bg-surface-container-low'
                    )}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold text-on-surface font-serif">{block.blockTitle}</h3>
                      <BlockIcon period={block.period} />
                    </div>
                    {block.period === 'evening' ? (
                      <div className="grid grid-cols-2 gap-4">
                        {block.tasks.map((task, index) => (
                          <div key={task.id}>
                            <TaskEveningCard
                              task={task}
                              index={index}
                              done={Boolean(doneMap[task.id])}
                              onToggle={() => void toggleTask(task)}
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <ul className="space-y-4">
                        {block.tasks.map((task, idx) => (
                          <div key={task.id}>
                            <TaskRow
                              task={task}
                              done={Boolean(doneMap[task.id])}
                              onToggle={() => void toggleTask(task)}
                              showExtraCheck={idx === 0 && !task.subtitle}
                            />
                          </div>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                </div>
              </div>

              {blockIdx === 0 && center.seasonalSpecial && (
                <SeasonalSpecialCard special={center.seasonalSpecial} onOpen={() => setSeasonalOpen(true)} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {loading && <p className="mt-6 text-sm text-outline">正在加载实践任务…</p>}

      {center.seasonalSpecial && (
        <SeasonalSpecialDialog
          open={seasonalOpen}
          special={center.seasonalSpecial}
          onClose={() => setSeasonalOpen(false)}
        />
      )}
    </main>
  );
};

function TaskRow({
  task,
  done,
  onToggle,
  showExtraCheck,
}: {
  task: PracticeTaskDef;
  done: boolean;
  onToggle: () => void;
  showExtraCheck?: boolean;
}) {
  return (
    <li className="flex items-center justify-between group/item">
      <div className="flex items-start gap-3 flex-1 min-w-0">
        <button
          type="button"
          onClick={onToggle}
          className={cn(
            'w-6 h-6 border-2 rounded flex items-center justify-center cursor-pointer transition-colors shrink-0 mt-0.5',
            done ? 'border-primary bg-primary/10' : 'border-outline group-hover/item:border-primary'
          )}
        >
          {done && <Icons.Check className="text-primary" size={14} />}
        </button>
        <div className="min-w-0">
          <span
            className={cn(
              'font-serif block',
              done ? 'text-on-surface line-through opacity-50' : 'text-on-surface-variant'
            )}
          >
            {task.title}
          </span>
          {task.hint && !done && (
            <span className="text-[10px] text-outline font-serif block mt-0.5 line-clamp-2">{task.hint}</span>
          )}
        </div>
      </div>
      {task.subtitle && <span className="text-xs font-serif italic text-outline shrink-0 ml-2">{task.subtitle}</span>}
      {showExtraCheck && done && <Icons.Check className="text-primary shrink-0 ml-2" size={14} />}
    </li>
  );
}

function TaskEveningCard({
  task,
  index,
  done,
  onToggle,
}: {
  task: PracticeTaskDef;
  index: number;
  done: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        'p-3 bg-surface-container rounded-lg border border-outline-variant/10 text-center',
        done && 'ring-2 ring-primary/30'
      )}
    >
      {index === 0 ? (
        <Icons.MoveRight className="text-primary mb-1 mx-auto" size={20} />
      ) : (
        <Icons.Waves className="text-primary mb-1 mx-auto" size={20} />
      )}
      <span className={cn('text-xs font-bold font-serif block', done && 'line-through opacity-60')}>{task.title}</span>
      {task.subtitle && <span className="text-[10px] text-outline font-serif">{task.subtitle}</span>}
    </button>
  );
}

function SeasonalSpecialCard({ special, onOpen }: { special: PracticeSeasonalSpecial; onOpen: () => void }) {
  return (
    <div className="flex gap-8 -ml-4">
      <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container z-20 shadow-lg border-4 border-background">
        <Icons.Sprout size={24} />
      </div>
      <div className="flex-1 bg-primary-container/10 p-6 rounded-2xl border-2 border-primary/20 backdrop-blur-sm relative overflow-hidden">
        <div className="absolute -right-4 -bottom-4 opacity-10">
          <Icons.FlaskConical className="text-primary" size={96} />
        </div>
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <span className="bg-secondary-container text-on-secondary-container text-[10px] px-2 py-0.5 rounded-sm font-bold">
            {special.badge}
          </span>
          <h3 className="text-lg font-bold text-primary italic font-serif">{special.title}</h3>
        </div>
        <p className="text-sm text-on-primary-container/80 leading-relaxed mb-4 font-serif">{special.summary}</p>
        <button
          type="button"
          onClick={onOpen}
          className="w-full py-2 bg-primary text-white rounded-full text-sm font-bold flex items-center justify-center gap-2 shadow-sm hover:opacity-90 transition-opacity"
        >
          <Icons.Timer size={16} />
          {special.actionLabel}
          {special.durationMinutes ? ` · ${special.durationMinutes} 分钟` : ''}
        </button>
      </div>
    </div>
  );
}

function SeasonalSpecialDialog({
  open,
  special,
  onClose,
}: {
  open: boolean;
  special: PracticeSeasonalSpecial;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-6" role="dialog" aria-modal="true">
      <button type="button" className="absolute inset-0 bg-black/45" onClick={onClose} aria-label="关闭" />
      <div className="relative z-10 w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-background border border-outline-variant/20 shadow-2xl p-6 font-serif">
        <div className="flex justify-between items-start gap-4 mb-4">
          <div>
            <span className="text-[10px] font-bold text-primary">{special.badge}</span>
            <h2 className="text-xl font-bold text-on-surface mt-1">{special.title}</h2>
          </div>
          <button type="button" onClick={onClose} className="p-2 rounded-full hover:bg-surface-container-high">
            <Icons.X size={20} />
          </button>
        </div>
        <p className="text-sm text-on-surface-variant leading-relaxed mb-4">{special.summary}</p>
        <ol className="space-y-2 list-none">
          {special.steps.map((step, i) => (
            <li key={step} className="flex gap-2 text-sm text-on-surface-variant">
              <span className="shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default Practice;
