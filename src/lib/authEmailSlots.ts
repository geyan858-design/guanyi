/** 规范邮箱（与库函数 normalize_canonical_email 一致：小写 + trim） */
export function normalizeCanonicalEmail(email: string): string {
  return email.trim().toLowerCase();
}

const SLOT_TAG_PREFIX = '+guanyi';

/** 第 2、3 个账号在 Supabase Auth 中使用的别名邮箱（第 1 个为原邮箱） */
export function authEmailForSlot(canonicalEmail: string, slot: 1 | 2 | 3): string {
  const canonical = normalizeCanonicalEmail(canonicalEmail);
  if (slot === 1) return canonical;
  const at = canonical.indexOf('@');
  if (at <= 0) return canonical;
  const local = canonical.slice(0, at);
  const domain = canonical.slice(at + 1);
  return `${local}${SLOT_TAG_PREFIX}${slot}@${domain}`;
}

/** 登录时按顺序尝试的 Auth 邮箱列表 */
export function loginAuthEmailCandidates(canonicalEmail: string): string[] {
  const canonical = normalizeCanonicalEmail(canonicalEmail);
  return [1, 2, 3].map((s) => authEmailForSlot(canonical, s as 1 | 2 | 3));
}

/** 注册前根据已有槽位选择下一个 Auth 邮箱 */
export function nextSignupAuthEmail(canonicalEmail: string, usedSlots: number[]): string | null {
  const order: (1 | 2 | 3)[] = [1, 2, 3];
  const used = new Set(usedSlots);
  const slot = order.find((s) => !used.has(s));
  if (!slot) return null;
  return authEmailForSlot(canonicalEmail, slot);
}
