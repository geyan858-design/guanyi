import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { cn } from '../lib/utils';
import { DataStatusBanner } from '../components/DataStatusBanner';
import { AddMedicineDialog } from '../components/AddMedicineDialog';
import { removeCustomMedicine } from '../data/medicineBoxCustom';
import {
  fetchMedicineBox,
  getLocalMedicineBox,
  rebuildBoxWithCustom,
  type MedicineItem,
} from '../data/medicineBoxLoad';
import { getSolarTermIndexForDate } from '../data/solarTerms';

const TABS = ['内服', '外用', '急救', '慢病'] as const;

const MedicineBox: React.FC = () => {
  const todayIndex = getSolarTermIndexForDate();
  const [selectedTab, setSelectedTab] = useState<(typeof TABS)[number]>('内服');
  const [box, setBox] = useState(() => getLocalMedicineBox(todayIndex));
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [addDialogOpen, setAddDialogOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchMedicineBox(todayIndex)
      .then((res) => {
        setBox(res.data);
        setFetchError(res.fetchError);
      })
      .finally(() => setLoading(false));
  }, [todayIndex]);

  const filteredMeds = useMemo(
    () => box.items.filter((item) => item.category === selectedTab),
    [box.items, selectedTab]
  );

  const handleCustomChanged = () => {
    setBox((prev) => rebuildBoxWithCustom(prev));
  };

  const handleRemoveCustom = (id: string) => {
    if (!removeCustomMedicine(id)) return;
    handleCustomChanged();
  };

  return (
    <main className="max-w-5xl mx-auto px-6 pt-24 pb-32 space-y-12">
      <section className="relative">
        <div className="absolute -top-12 -left-12 w-64 h-64 bg-primary-container/10 rounded-full blur-3xl -z-10" />
        <div className="flex flex-col gap-2">
          <span className="text-primary font-bold tracking-widest uppercase text-xs">家族养生套件</span>
          <h2 className="text-4xl font-serif font-bold text-on-surface">智能药箱</h2>
          <p className="text-on-surface-variant max-w-md opacity-80 italic font-serif">
            为您的时令避风港提供精准的草本追踪。
          </p>
        </div>

        {!loading && fetchError && (
          <DataStatusBanner fetchError={fetchError} usedFallback={false} className="mt-6 max-w-2xl" />
        )}

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:col-span-2 bg-surface-container-low rounded-xl p-6 flex flex-col justify-between relative overflow-hidden group shadow-sm"
          >
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform duration-700">
              <Icons.AlertTriangle size={120} />
            </div>
            <div>
              <h3 className="text-lg font-serif font-semibold mb-4 flex items-center gap-2">
                <Icons.Bell className="text-primary" size={20} />
                过期预警
              </h3>
              <div className="space-y-4">
                {box.alerts.length === 0 && (
                  <p className="text-sm text-outline font-serif">暂无过期或临期药品。</p>
                )}
                {box.alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={cn(
                      'flex items-center justify-between bg-white p-3 rounded-lg border-l-4 shadow-sm',
                      alert.expiryStatus === 'expired' ? 'border-error' : 'border-secondary'
                    )}
                  >
                    <div className="flex flex-col">
                      <span className="font-bold text-on-surface">{alert.name}</span>
                      {alert.batchNo && <span className="text-xs text-outline">批次: {alert.batchNo}</span>}
                      {!alert.batchNo && alert.expiryStatus === 'expiring' && (
                        <span className="text-xs text-outline">{alert.expiryLabel}</span>
                      )}
                    </div>
                    <span
                      className={cn(
                        'px-3 py-1 rounded-full text-xs font-bold',
                        alert.expiryStatus === 'expired'
                          ? 'bg-error/10 text-error'
                          : 'bg-secondary/10 text-secondary'
                      )}
                    >
                      {alert.expiryStatus === 'expired' ? '已过期' : '即将过期'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="bg-primary/5 border border-primary-container/20 rounded-xl p-6 flex flex-col items-center justify-center text-center space-y-4 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-primary-container/20 flex items-center justify-center">
              <Icons.CheckCircle className="text-primary" size={32} />
            </div>
            <div>
              <div className="text-3xl font-serif font-bold text-primary">{box.safeCount}</div>
              <div className="text-sm text-on-surface-variant font-medium">安全药品</div>
            </div>
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] uppercase tracking-tighter font-bold">
              安全状态
            </span>
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <div className="flex items-center gap-8 overflow-x-auto pb-2 no-scrollbar border-b border-outline-variant/10">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setSelectedTab(tab)}
              className={cn(
                'whitespace-nowrap pb-2 transition-all',
                selectedTab === tab
                  ? 'border-b-2 border-primary text-primary font-bold'
                  : 'border-b-2 border-transparent text-outline hover:text-on-surface'
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {loading && <p className="text-sm text-outline col-span-full">正在同步药箱…</p>}
          {!loading && filteredMeds.length === 0 && (
            <p className="text-sm text-outline col-span-full">该分类暂无药品。</p>
          )}
          {filteredMeds.map((med, idx) => (
            <div key={med.id}>
              <MedicineCard med={med} idx={idx} onRemove={med.isCustom ? handleRemoveCustom : undefined} />
            </div>
          ))}
          <button
            type="button"
            onClick={() => setAddDialogOpen(true)}
            className="border-2 border-dashed border-outline-variant p-4 flex flex-col items-center justify-center text-center rounded-t-[40px] rounded-b-[100px] opacity-60 hover:opacity-100 transition-opacity cursor-pointer min-h-[180px]"
          >
            <Icons.PlusCircle className="text-outline mb-2" size={40} />
            <span className="text-xs font-bold">手动添加</span>
          </button>
        </div>
      </section>

      {box.seasonalTip && (
        <section className="bg-surface-container-highest rounded-3xl p-8 shadow-sm">
          <div className="space-y-4 max-w-2xl">
            <span className="text-primary font-bold text-xs uppercase tracking-[0.2em]">
              时令推荐 · {box.seasonalTip.badge}
            </span>
            <h3 className="text-3xl font-serif font-bold text-on-surface italic">{box.seasonalTip.title}</h3>
            <p className="text-on-surface-variant leading-relaxed font-serif">{box.seasonalTip.summary}</p>
            <Link
              to={box.seasonalTip.linkPath}
              className="inline-block bg-primary text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg shadow-primary/20 hover:opacity-90"
            >
              探索百科
            </Link>
          </div>
        </section>
      )}

      <AddMedicineDialog
        open={addDialogOpen}
        defaultCategory={selectedTab}
        onClose={() => setAddDialogOpen(false)}
        onAdded={handleCustomChanged}
      />

      <div className="fixed bottom-28 right-6 z-[60] flex flex-col items-end gap-3 group">
        <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-xl shadow-xl border border-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <p className="text-[10px] font-bold text-primary flex items-center gap-1">
            <Icons.Sparkles size={12} />
            正在根据中国药典进行识别
          </p>
        </div>
        <button
          type="button"
          className="w-16 h-16 bg-gradient-to-br from-primary to-primary-container text-white rounded-full shadow-[0_8px_32px_rgba(19,52,28,0.3)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300"
        >
          <Icons.ScanBarcode size={32} />
        </button>
      </div>
    </main>
  );
};

function MedicineCard({
  med,
  idx,
  onRemove,
}: {
  med: MedicineItem;
  idx: number;
  onRemove?: (id: string) => void;
}) {
  const iconByIndex = ['Pill', 'Syringe', 'Leaf', 'Stethoscope'][idx % 4];
  const Icon = (Icons as Record<string, React.ComponentType<{ className?: string; size?: number }>>)[iconByIndex];

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-surface-container p-4 flex flex-col items-center text-center rounded-t-[40px] rounded-b-[100px] hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group border border-transparent hover:border-primary/10 relative"
    >
      {onRemove && (
        <button
          type="button"
          onClick={() => onRemove(med.id)}
          className="absolute top-2 right-2 p-1 rounded-full bg-white/90 text-outline hover:text-error opacity-0 group-hover:opacity-100 transition-opacity z-10"
          aria-label={`删除 ${med.name}`}
        >
          <Icons.Trash2 size={14} />
        </button>
      )}
      {med.isCustom && (
        <span className="absolute top-2 left-2 text-[9px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-1.5 py-0.5 rounded">
          自定义
        </span>
      )}
      <div className="w-16 h-16 rounded-full bg-white mb-4 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform relative">
        {Icon && <Icon className="text-primary-container" size={32} />}
        {med.expiryStatus !== 'safe' && (
          <span
            className={cn(
              'absolute -top-1 -right-1 w-3 h-3 rounded-full ring-2 ring-white',
              med.expiryStatus === 'expired' ? 'bg-error' : 'bg-secondary'
            )}
          />
        )}
      </div>
      <h4 className="font-serif font-bold text-on-surface text-lg">{med.name}</h4>
      <p className="text-xs text-outline mb-3">{med.spec}</p>
      <div className="bg-secondary-container/20 text-on-secondary-container text-[10px] px-2 py-0.5 rounded-sm font-bold uppercase tracking-widest">
        {med.tag}
      </div>
    </motion.div>
  );
}

export default MedicineBox;
