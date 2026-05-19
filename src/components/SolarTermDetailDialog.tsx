import React, { useEffect } from 'react';
import * as Icons from 'lucide-react';
import {
  formatSolarTermRangeLabel,
  getClothingGuideByIndex,
  getDietGuideByIndex,
  getSolarTermRangeByIndex,
  type SolarTerm,
} from '../data/solarTerms';
import { cn } from '../lib/utils';

type Props = {
  open: boolean;
  term: SolarTerm | null;
  onClose: () => void;
};

export const SolarTermDetailDialog: React.FC<Props> = ({ open, term, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open || !term) return null;
  const dateRange = formatSolarTermRangeLabel(getSolarTermRangeByIndex(term.index));
  const dietGuide = getDietGuideByIndex(term.index);
  const clothingGuide = getClothingGuideByIndex(term.index);

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="solar-term-dialog-title">
      <button type="button" className="absolute inset-0 bg-black/45 backdrop-blur-[2px]" onClick={onClose} aria-label="关闭遮罩" />
      <div
        className={cn(
          'relative z-10 w-full max-w-lg max-h-[88vh] sm:max-h-[85vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl',
          'bg-background border border-outline-variant/20 shadow-2xl p-6 sm:p-8 pb-10 font-serif'
        )}
      >
        <div className="flex justify-between items-start gap-4 mb-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold mb-1">二十四节气</p>
            <h2 id="solar-term-dialog-title" className="text-3xl font-black text-on-surface tracking-tight">
              {term.name}
            </h2>
            <p className="text-xs text-on-surface-variant mt-1">参考日期：{dateRange}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface hover:bg-surface-container-highest transition-colors"
            aria-label="关闭"
          >
            <Icons.X size={22} />
          </button>
        </div>

        <div className="space-y-6 text-on-surface-variant leading-relaxed">
          <section>
            <h3 className="text-sm font-bold text-on-surface mb-2 flex items-center gap-2">
              <Icons.BookOpen className="text-primary" size={18} />
              节气释义
            </h3>
            <p>{term.meaning}</p>
          </section>
          <section>
            <h3 className="text-sm font-bold text-on-surface mb-2 flex items-center gap-2">
              <Icons.Leaf className="text-primary" size={18} />
              物候与气候
            </h3>
            <p>{term.phenology}</p>
          </section>
          <section>
            <h3 className="text-sm font-bold text-on-surface mb-2 flex items-center gap-2">
              <Icons.HeartPulse className="text-secondary" size={18} />
              养生要点
            </h3>
            <p>{term.wellness}</p>
          </section>
          <section>
            <h3 className="text-sm font-bold text-on-surface mb-3">起居饮食提示</h3>
            <ul className="space-y-2 list-none">
              {term.tips.map((tip) => (
                <li key={tip} className="flex gap-2 text-sm">
                  <span className="text-primary font-bold">·</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h3 className="text-sm font-bold text-on-surface mb-3 flex items-center gap-2">
              <Icons.Utensils className="text-primary" size={18} />
              具体饮食指南
            </h3>
            <ul className="space-y-2 list-none">
              {dietGuide.map((tip) => (
                <li key={tip} className="flex gap-2 text-sm">
                  <span className="text-primary font-bold">·</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h3 className="text-sm font-bold text-on-surface mb-3 flex items-center gap-2">
              <Icons.Shirt className="text-secondary" size={18} />
              具体穿着指南
            </h3>
            <ul className="space-y-2 list-none">
              {clothingGuide.map((tip) => (
                <li key={tip} className="flex gap-2 text-sm">
                  <span className="text-secondary font-bold">·</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>
          <p className="text-[10px] text-outline leading-relaxed border-t border-outline-variant/20 pt-4">
            以上内容供文化科普与日常养生参考，不构成医疗诊断或处方。患病、妊娠、服药者请遵医嘱。
          </p>
        </div>
      </div>
    </div>
  );
};
