import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { DataStatusBanner } from '../components/DataStatusBanner';
import { LocalOnlyHint } from '../components/LocalOnlyHint';
import { fallbackPracticeTasks, fetchPracticeTasks, type PracticeTask } from '../data/content';
import { readPracticeStatus, setPracticeStatus } from '../data/userActions';

const Practice: React.FC = () => {
  const [tasks, setTasks] = useState<PracticeTask[]>(fallbackPracticeTasks);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [usedFallback, setUsedFallback] = useState(false);
  const [doneMap, setDoneMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setDoneMap(readPracticeStatus());
  }, []);

  useEffect(() => {
    let mounted = true;
    fetchPracticeTasks()
      .then((res) => {
        if (!mounted) return;
        setTasks(res.items);
        setFetchError(res.fetchError);
        setUsedFallback(res.usedFallback);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const morningTasks = useMemo(() => tasks.filter((t) => t.period === 'morning'), [tasks]);
  const noonTasks = useMemo(() => tasks.filter((t) => t.period === 'noon'), [tasks]);
  const eveningTasks = useMemo(() => tasks.filter((t) => t.period === 'evening'), [tasks]);

  const toggleTask = async (task: PracticeTask) => {
    const next = !doneMap[task.id];
    const updated = { ...doneMap, [task.id]: next };
    setDoneMap(updated);
    await setPracticeStatus(task.id, task.title, next);
  };

  return (
    <main className="pt-24 px-6 max-w-2xl mx-auto relative pb-32">
      {/* Header Section */}
      <section className="mb-12 relative">
        <div className="absolute -top-8 -left-4 text-primary/5 text-8xl font-black pointer-events-none select-none font-serif">
          春分
        </div>
        <h2 className="text-4xl font-black text-on-surface tracking-tighter mb-2 font-serif">养生实践中心</h2>
        <p className="text-on-surface-variant font-serif italic">养生实践中心 • 今日任务</p>
        {!loading && (
          <DataStatusBanner fetchError={fetchError} usedFallback={usedFallback} className="mt-6" />
        )}
        <LocalOnlyHint className="mt-4" />
      </section>

      {/* Ziwu Liuzhu Timeline */}
      <div className="relative flex">
        {/* The Vertical Timeline Axis */}
        <div className="absolute left-6 top-0 bottom-0 w-[1px] bg-outline-variant/30 ml-[2px]"></div>
        <div className="flex-1 space-y-16 relative">
          
          {/* Morning Node (Mao Hour) */}
          <div className="flex gap-8 group">
            <div className="relative z-10">
              <div className="w-4 h-4 rounded-full bg-primary ring-4 ring-primary/20 shadow-[0_0_15px_rgba(68,102,74,0.4)] transition-transform duration-500 group-hover:scale-125"></div>
              <div className="absolute -left-16 top-0 text-sm font-bold text-primary text-right w-12 font-serif">
                卯时<br/><span className="text-[10px] font-normal opacity-60">5:00-7:00</span>
              </div>
            </div>
            <div className="flex-1 -mt-2">
              <motion.div 
                whileHover={{ y: -2 }}
                className="bg-white p-6 rounded-xl shadow-sm border border-outline-variant/5 hover:shadow-md transition-shadow relative overflow-hidden"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-on-surface font-serif">晨起固齿疏头</h3>
                  <Icons.Sun className="text-primary" size={20} />
                </div>
                <ul className="space-y-4">
                  {morningTasks.map((task, idx) => (
                    <li key={task.id} className="flex items-center justify-between group/item">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => toggleTask(task)}
                          className={`w-6 h-6 border-2 rounded flex items-center justify-center cursor-pointer transition-colors ${
                            doneMap[task.id] ? 'border-primary bg-primary/10' : 'border-outline group-hover/item:border-primary'
                          }`}
                        >
                          {doneMap[task.id] && <Icons.Check className="text-primary" size={14} />}
                        </button>
                        <span className={`font-serif ${doneMap[task.id] ? 'text-on-surface line-through opacity-50' : 'text-on-surface-variant'}`}>
                          {task.title}
                        </span>
                      </div>
                      {task.subtitle && <span className="text-xs font-serif italic text-outline">{task.subtitle}</span>}
                      {idx === 0 && !task.subtitle && doneMap[task.id] && <Icons.Check className="text-primary" size={14} />}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>

          {/* Seasonal Special Task */}
          <div className="flex gap-8 -ml-4">
            <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container z-20 shadow-lg border-4 border-background">
              <Icons.Sprout size={24} />
            </div>
            <div className="flex-1 bg-primary-container/10 p-6 rounded-2xl border-2 border-primary/20 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute -right-4 -bottom-4 opacity-10">
                <Icons.FlaskConical className="text-primary" size={96} />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-secondary-container text-on-secondary-container text-[10px] px-2 py-0.5 rounded-sm font-bold">春分特供</span>
                <h3 className="text-lg font-bold text-primary italic font-serif">春分特供：柔肝茶</h3>
              </div>
              <p className="text-sm text-on-primary-container/80 leading-relaxed mb-4 font-serif">
                取野菊5g、枸杞3g，温水冲泡。于春分时节缓缓啜饮，以平肝气。
              </p>
              <button className="w-full py-2 bg-primary text-white rounded-full text-sm font-bold flex items-center justify-center gap-2 shadow-sm hover:opacity-90 transition-opacity">
                <Icons.Timer size={16} />
                开始冲泡
              </button>
            </div>
          </div>

          {/* Noon Node (Wu Hour) */}
          <div className="flex gap-8 group opacity-70 hover:opacity-100 transition-opacity">
            <div className="relative z-10">
              <div className="w-4 h-4 rounded-full bg-outline-variant transition-transform duration-500 group-hover:scale-125"></div>
              <div className="absolute -left-16 top-0 text-sm font-bold text-outline text-right w-12 font-serif">
                午时<br/><span className="text-[10px] font-normal opacity-60">11:00-13:00</span>
              </div>
            </div>
            <div className="flex-1 -mt-2">
              <div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/5">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-on-surface font-serif">午间调养</h3>
                  <Icons.Moon className="text-outline" size={20} />
                </div>
                <div className="space-y-4">
                  {noonTasks.map((task) => (
                    <div key={task.id} className="flex items-center gap-3">
                      <button
                        onClick={() => toggleTask(task)}
                        className={`w-6 h-6 border-2 rounded flex items-center justify-center ${
                          doneMap[task.id] ? 'border-primary bg-primary/10' : 'border-outline'
                        }`}
                      >
                        {doneMap[task.id] && <Icons.Check className="text-primary" size={14} />}
                      </button>
                      <span className={`font-serif ${doneMap[task.id] ? 'line-through opacity-50' : 'text-on-surface-variant'}`}>{task.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Evening Node (You Hour) */}
          <div className="flex gap-8 group opacity-70 hover:opacity-100 transition-opacity">
            <div className="relative z-10">
              <div className="w-4 h-4 rounded-full bg-outline-variant transition-transform duration-500 group-hover:scale-125"></div>
              <div className="absolute -left-16 top-0 text-sm font-bold text-outline text-right w-12 font-serif">
                酉时<br/><span className="text-[10px] font-normal opacity-60">17:00-19:00</span>
              </div>
            </div>
            <div className="flex-1 -mt-2">
              <div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/5">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-on-surface font-serif">酉时肾经</h3>
                  <Icons.Footprints className="text-outline" size={20} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {eveningTasks.map((task, index) => (
                    <button
                      key={task.id}
                      onClick={() => toggleTask(task)}
                      className={`p-3 bg-surface-container rounded-lg border border-outline-variant/10 text-center ${
                        doneMap[task.id] ? 'ring-2 ring-primary/30' : ''
                      }`}
                    >
                      {index === 0 ? (
                        <Icons.MoveRight className="text-primary mb-1 mx-auto" size={20} />
                      ) : (
                        <Icons.Waves className="text-primary mb-1 mx-auto" size={20} />
                      )}
                      <span className={`text-xs font-bold font-serif ${doneMap[task.id] ? 'line-through opacity-60' : ''}`}>{task.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {loading && <p className="mt-6 text-sm text-outline">正在加载实践任务...</p>}

      {/* FAB */}
      <button className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-lg shadow-primary/30 flex items-center justify-center z-40 transition-transform active:scale-95">
        <Icons.Plus size={24} />
      </button>
    </main>
  );
};

export default Practice;
