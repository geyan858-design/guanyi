import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { hasSupabaseConfig } from '../lib/supabaseClient';
import { cn } from '../lib/utils';

/** 已配置 Supabase 但未登录：提示收藏/打卡仅本地；未配置时不展示（由 DataStatusBanner 说明） */
export const LocalOnlyHint: React.FC<{ className?: string }> = ({ className }) => {
  const { user } = useAuth();
  if (!hasSupabaseConfig || user) return null;
  return (
    <div
      className={cn(
        'rounded-xl border border-primary/25 bg-primary/5 px-3 py-2.5 text-xs text-on-surface-variant font-serif leading-relaxed',
        className
      )}
    >
      未登录：收藏与打卡仅保存在本设备。{' '}
      <Link to="/login" className="font-bold text-primary underline underline-offset-2">
        登录
      </Link>{' '}
      后可同步到云端。
    </div>
  );
};
