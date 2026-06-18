import React, { useEffect, useState } from 'react';
import * as Icons from 'lucide-react';
import { cn } from '../lib/utils';
import { addCustomMedicine, type CustomMedicineInput } from '../data/medicineBoxCustom';
import type { MedicineCategory, MedicineExpiryStatus } from '../data/medicineBoxCatalog';

const CATEGORIES: MedicineCategory[] = ['内服', '外用', '急救', '慢病'];
const EXPIRY_OPTIONS: { value: MedicineExpiryStatus; label: string }[] = [
  { value: 'safe', label: '安全' },
  { value: 'expiring', label: '即将过期' },
  { value: 'expired', label: '已过期' },
];

type Props = {
  open: boolean;
  defaultCategory: MedicineCategory;
  onClose: () => void;
  onAdded: () => void;
};

export const AddMedicineDialog: React.FC<Props> = ({ open, defaultCategory, onClose, onAdded }) => {
  const [name, setName] = useState('');
  const [spec, setSpec] = useState('');
  const [tag, setTag] = useState('');
  const [effect, setEffect] = useState('');
  const [category, setCategory] = useState<MedicineCategory>(defaultCategory);
  const [batchNo, setBatchNo] = useState('');
  const [expiryStatus, setExpiryStatus] = useState<MedicineExpiryStatus>('safe');
  const [expiryLabel, setExpiryLabel] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setCategory(defaultCategory);
    setError(null);
  }, [open, defaultCategory]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('请填写药品名称');
      return;
    }
    if (!spec.trim()) {
      setError('请填写规格');
      return;
    }
    const input: CustomMedicineInput = {
      name: name.trim(),
      spec: spec.trim(),
      tag: tag.trim() || undefined,
      effect: effect.trim() || undefined,
      category,
      batchNo: batchNo.trim() || undefined,
      expiryStatus,
      expiryLabel: expiryLabel.trim() || undefined,
    };
    addCustomMedicine(input);
    setName('');
    setSpec('');
    setTag('');
    setEffect('');
    setBatchNo('');
    setExpiryLabel('');
    setExpiryStatus('safe');
    setError(null);
    onAdded();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-6" role="dialog" aria-modal="true">
      <button type="button" className="absolute inset-0 bg-black/45" onClick={onClose} aria-label="关闭" />
      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-background border border-outline-variant/20 shadow-2xl p-6 font-serif space-y-4"
      >
        <div className="flex justify-between items-start gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold">手动添加</p>
            <h2 className="text-xl font-bold text-on-surface mt-1">添加药品</h2>
          </div>
          <button type="button" onClick={onClose} className="p-2 rounded-full hover:bg-surface-container-high">
            <Icons.X size={20} />
          </button>
        </div>

        <label className="block space-y-1">
          <span className="text-xs text-outline">药品名称 *</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-outline-variant/30 bg-surface-container-low text-on-surface text-sm"
            placeholder="如：维生素C片"
            autoFocus
          />
        </label>

        <label className="block space-y-1">
          <span className="text-xs text-outline">规格 *</span>
          <input
            value={spec}
            onChange={(e) => setSpec(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-outline-variant/30 bg-surface-container-low text-on-surface text-sm"
            placeholder="如：100mg × 30片"
          />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="block space-y-1">
            <span className="text-xs text-outline">分类</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as MedicineCategory)}
              className="w-full px-3 py-2 rounded-lg border border-outline-variant/30 bg-surface-container-low text-on-surface text-sm"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-1">
            <span className="text-xs text-outline">标签</span>
            <input
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-outline-variant/30 bg-surface-container-low text-on-surface text-sm"
              placeholder="常备"
            />
          </label>
        </div>

        <label className="block space-y-1">
          <span className="text-xs text-outline">功效说明（可选）</span>
          <input
            value={effect}
            onChange={(e) => setEffect(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-outline-variant/30 bg-surface-container-low text-on-surface text-sm"
            placeholder="如：补充维生素"
          />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="block space-y-1">
            <span className="text-xs text-outline">批次号（可选）</span>
            <input
              value={batchNo}
              onChange={(e) => setBatchNo(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-outline-variant/30 bg-surface-container-low text-on-surface text-sm"
              placeholder="20260315"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs text-outline">有效期状态</span>
            <select
              value={expiryStatus}
              onChange={(e) => setExpiryStatus(e.target.value as MedicineExpiryStatus)}
              className="w-full px-3 py-2 rounded-lg border border-outline-variant/30 bg-surface-container-low text-on-surface text-sm"
            >
              {EXPIRY_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {expiryStatus !== 'safe' && (
          <label className="block space-y-1">
            <span className="text-xs text-outline">过期说明（可选）</span>
            <input
              value={expiryLabel}
              onChange={(e) => setExpiryLabel(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-outline-variant/30 bg-surface-container-low text-on-surface text-sm"
              placeholder={expiryStatus === 'expired' ? '已过期' : '12天后过期'}
            />
          </label>
        )}

        {error && <p className="text-sm text-error">{error}</p>}

        <p className="text-[10px] text-outline leading-relaxed">手动添加的药品保存在本设备，不会上传至云端。</p>

        <button
          type="submit"
          className={cn(
            'w-full py-3 rounded-full text-sm font-bold text-white bg-primary',
            'hover:opacity-90 transition-opacity'
          )}
        >
          保存到药箱
        </button>
      </form>
    </div>
  );
};
