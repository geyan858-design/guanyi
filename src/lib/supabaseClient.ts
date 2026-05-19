/// <reference types="vite/client" />
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const rawUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim();
const rawKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim();

function isValidHttpUrl(s: string | undefined): s is string {
  if (!s) return false;
  try {
    const u = new URL(s);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

/** 同时为真时才会创建客户端，避免未配置时向占位域名发请求、刷屏 Network */
export const hasSupabaseConfig = isValidHttpUrl(rawUrl) && Boolean(rawKey && rawKey.length > 0);

/**
 * 已配置时为真实客户端；未配置时为 `null`，调用方须先判断，避免请求 `placeholder.supabase.co`。
 */
export const supabase: SupabaseClient | null = hasSupabaseConfig
  ? createClient(rawUrl!, rawKey!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

let envWarned = false;

export function assertSupabaseEnv() {
  if (hasSupabaseConfig || envWarned) return;
  envWarned = true;
  // eslint-disable-next-line no-console
  console.warn(
    '[Supabase] 未检测到有效配置：请在项目根目录 `.env` 中设置 VITE_SUPABASE_URL（https://xxx.supabase.co）与 VITE_SUPABASE_ANON_KEY（anon public key），变量名必须以 VITE_ 开头；保存后请重启 `npm run dev`。未配置时不会请求云端，界面使用本地示例数据。'
  );
}
