/** 将 Supabase Auth 常见英文错误转为可读中文 */
export function mapAuthErrorMessage(message: string): string {
  const m = message.trim();
  const lower = m.toLowerCase();

  if (lower.includes('invalid login credentials')) return '邮箱或密码不正确';
  if (lower.includes('email not confirmed')) return '邮箱尚未验证，请查收邮件中的链接后再登录';
  if (lower.includes('已达注册上限') || lower.includes('最多 3 个账号')) {
    return '该邮箱已注册 3 个账号，无法继续注册，请直接登录或更换邮箱';
  }
  if (lower.includes('user already registered')) return '该邮箱已注册，请直接登录';
  if (lower.includes('already registered')) return '该邮箱已注册，请直接登录';
  if (lower.includes('password should be at least')) return '密码长度不符合要求';
  if (lower.includes('signup requires a valid password')) return '请设置符合要求的密码';
  if (lower.includes('unable to validate email address')) return '邮箱格式无效';
  if (lower.includes('rate limit')) return '请求过于频繁，请稍后再试';
  if (lower.includes('network')) return '网络异常，请检查连接后重试';

  return m;
}
