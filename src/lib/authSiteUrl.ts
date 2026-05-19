/**
 * 邮件验证、找回密码等跳转用的站点根地址。
 * 优先 VITE_APP_URL（生产部署域名）；否则用当前 window.origin（本地开发）。
 */
export function getAuthSiteUrl(): string {
  const fromEnv = (import.meta.env.VITE_APP_URL as string | undefined)?.trim();
  if (fromEnv && /^https?:\/\//i.test(fromEnv)) {
    return fromEnv.replace(/\/$/, '');
  }
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return '';
}

/** 登录成功后的安全回跳路径（仅站内） */
export function safeInternalPath(raw: string | null | undefined, fallback = '/profile'): string {
  if (!raw?.trim()) return fallback;
  const p = raw.trim();
  if (!p.startsWith('/') || p.startsWith('//') || p.includes('://')) return fallback;
  return p;
}
