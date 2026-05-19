import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { cn } from '../lib/utils';
import { DataStatusBanner } from '../components/DataStatusBanner';
import { fallbackMedicineItems, fetchMedicineItems, type MedicineItem } from '../data/content';

const MedicineBox: React.FC = () => {
  const tabs = ['内服', '外用', '急救', '慢病'];
  const [selectedTab, setSelectedTab] = useState('内服');
  const [medicines, setMedicines] = useState<MedicineItem[]>(fallbackMedicineItems);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [usedFallback, setUsedFallback] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetchMedicineItems()
      .then((res) => {
        if (!mounted) return;
        setMedicines(res.items);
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

  const filteredMeds = useMemo(
    () => medicines.filter((item) => item.category.includes(selectedTab)),
    [medicines, selectedTab]
  );

  const safeCount = medicines.length;

  return (
    <main className="max-w-5xl mx-auto px-6 pt-24 pb-32 space-y-12">
      {/* Title & Hero Section */}
      <section className="relative">
        <div className="absolute -top-12 -left-12 w-64 h-64 bg-primary-container/10 rounded-full blur-3xl -z-10"></div>
        <div className="flex flex-col gap-2">
          <span className="text-primary font-bold tracking-widest uppercase text-xs">家族养生套件</span>
          <h2 className="text-4xl font-serif font-bold text-on-surface">智能药箱</h2>
          <p className="text-on-surface-variant max-w-md opacity-80 italic font-serif">为您的时令避风港提供精准的草本追踪。</p>
        </div>

        {!loading && (
          <DataStatusBanner fetchError={fetchError} usedFallback={usedFallback} className="mt-6 max-w-2xl" />
        )}

        {/* Expiry Alerts Section */}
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
                <div className="flex items-center justify-between bg-white p-3 rounded-lg border-l-4 border-error shadow-sm">
                  <div className="flex flex-col">
                    <span className="font-bold text-on-surface">板蓝根颗粒</span>
                    <span className="text-xs text-outline">批次: 20220315</span>
                  </div>
                  <span className="bg-error/10 text-error px-3 py-1 rounded-full text-xs font-bold">已过期</span>
                </div>
                <div className="flex items-center justify-between bg-white p-3 rounded-lg border-l-4 border-secondary shadow-sm">
                  <div className="flex flex-col">
                    <span className="font-bold text-on-surface">小柴胡汤</span>
                    <span className="text-xs text-outline">12天后过期</span>
                  </div>
                  <span className="bg-secondary/10 text-secondary px-3 py-1 rounded-full text-xs font-bold">即将过期</span>
                </div>
              </div>
            </div>
            <button className="mt-6 text-sm text-primary font-bold flex items-center gap-1 hover:underline">
              查看所有提醒 <Icons.ArrowRight size={14} />
            </button>
          </motion.div>

          <div className="bg-primary/5 border border-primary-container/20 rounded-xl p-6 flex flex-col items-center justify-center text-center space-y-4 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-primary-container/20 flex items-center justify-center">
              <Icons.CheckCircle className="text-primary" size={32} />
            </div>
            <div>
              <div className="text-3xl font-serif font-bold text-primary">{safeCount}</div>
              <div className="text-sm text-on-surface-variant font-medium">安全药品</div>
            </div>
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] uppercase tracking-tighter font-bold">安全状态</span>
          </div>
        </div>
      </section>

      {/* Classification Tabs */}
      <section className="space-y-8">
        <div className="flex items-center gap-8 overflow-x-auto pb-2 no-scrollbar border-b border-outline-variant/10">
          {tabs.map((tab) => (
            <button 
              key={tab} 
              onClick={() => setSelectedTab(tab)}
              className={cn(
                "whitespace-nowrap pb-2 transition-all",
                selectedTab === tab ? "border-b-2 border-primary text-primary font-bold" : "border-b-2 border-transparent text-outline hover:text-on-surface"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Medicine Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {loading && <p className="text-sm text-outline col-span-full">正在加载药箱数据...</p>}
          {!loading && filteredMeds.length === 0 && <p className="text-sm text-outline col-span-full">该分类暂无药品。</p>}
          {filteredMeds.map((med, idx) => {
            const iconByIndex = ['Pill', 'Syringe', 'Leaf', 'Stethoscope'][idx % 4];
            const Icon = (Icons as any)[iconByIndex];
            return (
              <motion.div 
                key={med.id}
                whileHover={{ y: -5 }}
                className="bg-surface-container p-4 flex flex-col items-center text-center rounded-t-[40px] rounded-b-[100px] hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group border border-transparent hover:border-primary/10"
              >
                <div className="w-16 h-16 rounded-full bg-white mb-4 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                  <Icon className="text-primary-container" size={32} />
                </div>
                <h4 className="font-serif font-bold text-on-surface text-lg">{med.name}</h4>
                <p className="text-xs text-outline mb-3">{med.spec}</p>
                <div className="bg-secondary-container/20 text-on-secondary-container text-[10px] px-2 py-0.5 rounded-sm font-bold uppercase tracking-widest">{med.tag}</div>
              </motion.div>
            );
          })}
          <div className="border-2 border-dashed border-outline-variant p-4 flex flex-col items-center justify-center text-center rounded-t-[40px] rounded-b-[100px] opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
            <Icons.PlusCircle className="text-outline mb-2" size={40} />
            <span className="text-xs font-bold">手动添加</span>
          </div>
        </div>
      </section>

      {/* Seasonal Highlight */}
      <section className="bg-surface-container-highest rounded-3xl p-8 flex flex-col md:flex-row gap-8 items-center relative overflow-hidden shadow-sm">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <img 
            className="w-full h-full object-cover" 
            alt="Herbalist workshop"
            referrerPolicy="no-referrer"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBap6z0A2zYAzN8RKrAYumgO5GXdRAVnh6Uzf5Qd5G9FofU5_VbVkbxqggwKKKbZ_gJhiMP8nfdf-QrjL7jtVpaBXXh5hsZjSt24JzN2O_v_DbQvu9vN9N0CS_kxWxxGwmVpjBZPjG_oo_8RBcKyfEvv4pmib3_2ZYboxdOtGNsjzhjnIfd08ogadX9W9MmhG0VB04CpnI1xcyB4xssxqfIjy6bLV5YuFW1OHqM8NOVHckYPv_QNRoHgQjvAOS7J5TUNWyB2l5w2Hn1" 
          />
        </div>
        <div className="flex-1 space-y-4 z-10">
          <span className="text-primary font-bold text-xs uppercase tracking-[0.2em]">时令推荐</span>
          <h3 className="text-3xl font-serif font-bold text-on-surface italic">春季养肝</h3>
          <p className="text-on-surface-variant leading-relaxed font-serif">随着春分临近，优先选择能疏肝理气的草本植物。菊花和薄荷是本月药箱的极佳补充。</p>
          <button className="bg-primary text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg shadow-primary/20">探索百科</button>
        </div>
        <div className="flex-shrink-0 z-10">
          <div className="w-48 h-48 rounded-2xl overflow-hidden rotate-3 shadow-2xl">
            <img 
              className="w-full h-full object-cover" 
              alt="枸杞"
              referrerPolicy="no-referrer"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAreqo9rcc_O780IgM258lh_ApJr38X-dGgC3JKbbh83H1HsV9fTScZ0ZhEXhtcRBXe6gPPzYUv5uoK-pLEaXf4CFkBDkAn1PJkMgEYzbudF40lKqs2yf_Jd3qLRC6rBnhgtsE4h1Q_C9Mw9RNdlg_IIv7f6kInulhS1SxjZei-7cS_MV-ZNNhkjN5GGEI5WPcD71yzuGXEary8yXjp4aN6CrNfDvqfW8XSE6i3THI2bnmejsNrKnxn3oLB-q168201mqAZ_F5VhlnK" 
            />
          </div>
        </div>
      </section>

      {/* FAB */}
      <div className="fixed bottom-28 right-6 z-[60] flex flex-col items-end gap-3 group">
        <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-xl shadow-xl border border-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <p className="text-[10px] font-bold text-primary flex items-center gap-1">
            <Icons.Sparkles size={12} />
            正在根据中国药典进行识别
          </p>
        </div>
        <button className="w-16 h-16 bg-gradient-to-br from-primary to-primary-container text-white rounded-full shadow-[0_8px_32px_rgba(19,52,28,0.3)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300">
          <Icons.ScanBarcode size={32} />
        </button>
      </div>
    </main>
  );
};

export default MedicineBox;
