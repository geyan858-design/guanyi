import React from 'react';
import * as Icons from 'lucide-react';
import { hasSupabaseConfig } from '../lib/supabaseClient';
import { cn } from '../lib/utils';

type Props = {
  /** Supabase 返回的错误文案；无请求错误时为 null */
  fetchError: string | null;
  /** 是否使用了内置示例数据（含：请求失败或云端无行） */
  usedFallback: boolean;
  className?: string;
};

/**
 * 列表类接口：区分「请求失败」与「表为空仍展示示例」，避免静默 fallback。
 */
export const DataStatusBanner: React.FC<Props> = ({ fetchError, usedFallback, className }) => {
  if (fetchError) {
    return (
      <div
        className={cn(
          'flex gap-3 rounded-xl border border-error/30 bg-error-container/25 px-4 py-3 text-sm text-on-error-container font-serif',
          className
        )}
        role="alert"
      >
        <Icons.AlertCircle className="shrink-0 text-error" size={20} />
        <div>
          <p className="font-bold text-error">云端数据加载失败</p>
          <p className="mt-1 opacity-90">{fetchError}</p>
          <p className="mt-1 text-xs opacity-80">已改为展示内置示例，便于继续浏览。</p>
        </div>
      </div>
    );
  }

  if (usedFallback) {
    return (
      <div
        className={cn(
          'flex gap-3 rounded-xl border border-outline-variant/40 bg-surface-container-high/80 px-4 py-3 text-sm text-on-surface-variant font-serif',
          className
        )}
      >
        <Icons.Info className="shrink-0 text-primary" size={20} />
        <p>
          {!hasSupabaseConfig ? (
            <>
              未检测到 <code className="text-xs bg-surface-container px-1 rounded">VITE_SUPABASE_URL</code> /{' '}
              <code className="text-xs bg-surface-container px-1 rounded">VITE_SUPABASE_ANON_KEY</code>
              ，未发起任何云端请求。当前为<strong className="text-on-surface">内置示例</strong>；在项目根目录{' '}
              <code className="text-xs bg-surface-container px-1 rounded">.env</code> 填写后请重启{' '}
              <code className="text-xs bg-surface-container px-1 rounded">npm run dev</code>。
            </>
          ) : (
            <>
              云端暂无记录或未建表，当前为<strong className="text-on-surface">示例数据</strong>。配置表并写入数据后将自动替换。
            </>
          )}
        </p>
      </div>
    );
  }

  return null;
};
