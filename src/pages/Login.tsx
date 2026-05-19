import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { hasSupabaseConfig } from '../lib/supabaseClient';
import { safeInternalPath } from '../lib/authSiteUrl';
import { cn } from '../lib/utils';

type Mode = 'signin' | 'signup' | 'forgot';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { signIn, signUp, loading: authLoading, resetPasswordForEmail, resendSignupConfirmation } = useAuth();

  const [mode, setMode] = useState<Mode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const afterLoginPath = safeInternalPath(searchParams.get('redirect') ?? searchParams.get('returnUrl'));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    const trimmed = email.trim();
    if (!trimmed) {
      setError('请填写邮箱');
      return;
    }
    if (mode === 'forgot') {
      setSubmitting(true);
      const { error: err } = await resetPasswordForEmail(trimmed);
      setSubmitting(false);
      if (err) {
        setError(err.message);
        return;
      }
      setMessage('若该邮箱已注册，您将收到重置密码邮件，请按邮件说明操作（并检查垃圾箱）。');
      return;
    }
    if (!password) {
      setError('请填写密码');
      return;
    }
    if (password.length < 6) {
      setError('密码至少 6 位');
      return;
    }
    if (mode === 'signup' && password !== confirmPassword) {
      setError('两次输入的密码不一致');
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'signin') {
        const { error: err } = await signIn(trimmed, password);
        if (err) {
          setError(err.message);
          return;
        }
        navigate(afterLoginPath, { replace: true });
      } else {
        const { error: err, needsEmailConfirmation } = await signUp(trimmed, password, {
          fullName: fullName.trim() || undefined,
        });
        if (err) {
          setError(err.message);
          return;
        }
        if (needsEmailConfirmation) {
          setMessage(
            '注册成功。项目已开启邮箱验证：请查收邮件并点击链接完成验证后再登录。若未收到，可点击下方「重发验证邮件」。'
          );
        } else {
          setMessage('注册成功，已自动登录。');
          navigate(afterLoginPath, { replace: true });
        }
        setPassword('');
        setConfirmPassword('');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const onResendVerification = async () => {
    setError(null);
    setMessage(null);
    const trimmed = email.trim();
    if (!trimmed) {
      setError('请先填写注册时使用的邮箱');
      return;
    }
    setSubmitting(true);
    const { error: err } = await resendSignupConfirmation(trimmed);
    setSubmitting(false);
    if (err) {
      setError(err.message);
      return;
    }
    setMessage('验证邮件已重新发送，请查收邮箱。');
  };

  if (authLoading) {
    return (
      <main className="pt-24 pb-32 px-6 max-w-md mx-auto min-h-screen flex items-center justify-center">
        <p className="text-sm text-outline font-serif">加载中…</p>
      </main>
    );
  }

  return (
    <main className="pt-24 pb-32 px-6 max-w-md mx-auto min-h-screen">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary mb-2">
            <Icons.LogIn size={28} />
          </div>
          <h1 className="text-2xl font-serif font-bold text-on-surface">
            {mode === 'signin' ? '登录观颐' : mode === 'signup' ? '注册账号' : '找回密码'}
          </h1>
          <p className="text-sm text-on-surface-variant font-serif leading-relaxed">
            {mode === 'forgot'
              ? '输入注册邮箱，我们将发送重置密码链接（有效期以邮件说明为准）。'
              : '登录后收藏、养生打卡与本草提交等功能可同步到云端（需 Supabase 与 RLS 已配置）。'}
          </p>
        </div>

        {!hasSupabaseConfig && (
          <div
            className="rounded-xl border border-outline-variant/40 bg-surface-container-high/90 px-4 py-3 text-sm text-on-surface-variant font-serif"
            role="status"
          >
            当前未配置 Supabase：请先在根目录 <code className="text-xs">.env</code> 设置{' '}
            <code className="text-xs">VITE_SUPABASE_URL</code> 与 <code className="text-xs">VITE_SUPABASE_ANON_KEY</code>
            ，保存后重启开发服务器。
          </div>
        )}

        {hasSupabaseConfig && (
          <div className="flex rounded-2xl bg-surface-container-low p-1 border border-outline-variant/20">
            {(['signin', 'signup', 'forgot'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMode(m);
                  setError(null);
                  setMessage(null);
                }}
                className={cn(
                  'flex-1 py-2.5 text-xs font-bold font-serif rounded-xl transition-colors',
                  mode === m ? 'bg-primary text-white shadow-sm' : 'text-outline hover:text-on-surface'
                )}
              >
                {m === 'signin' ? '登录' : m === 'signup' ? '注册' : '找回密码'}
              </button>
            ))}
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-outline uppercase tracking-widest mb-2">邮箱</label>
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-outline-variant/30 bg-surface-container-low font-serif text-on-surface placeholder:text-outline/50 focus:outline-none focus:ring-2 focus:ring-primary/40"
              placeholder="you@example.com"
            />
          </div>

          {mode === 'signup' && (
            <div>
              <label className="block text-xs font-bold text-outline uppercase tracking-widest mb-2">
                昵称（可选）
              </label>
              <input
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-outline-variant/30 bg-surface-container-low font-serif focus:outline-none focus:ring-2 focus:ring-primary/40"
                placeholder="用于个人中心展示"
              />
            </div>
          )}

          {mode !== 'forgot' && (
            <>
              <div>
                <label className="block text-xs font-bold text-outline uppercase tracking-widest mb-2">密码</label>
                <input
                  type="password"
                  autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-outline-variant/30 bg-surface-container-low font-serif focus:outline-none focus:ring-2 focus:ring-primary/40"
                  placeholder="至少 6 位"
                />
              </div>
              {mode === 'signup' && (
                <div>
                  <label className="block text-xs font-bold text-outline uppercase tracking-widest mb-2">
                    确认密码
                  </label>
                  <input
                    type="password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-outline-variant/30 bg-surface-container-low font-serif focus:outline-none focus:ring-2 focus:ring-primary/40"
                    placeholder="再次输入密码"
                  />
                </div>
              )}
            </>
          )}

          {error && (
            <div className="space-y-2">
              <p className="text-sm text-error font-serif bg-error-container/30 px-3 py-2 rounded-lg">{error}</p>
              {mode === 'signin' && error.includes('尚未验证') && (
                <button
                  type="button"
                  onClick={() => void onResendVerification()}
                  disabled={submitting}
                  className="text-xs text-primary font-serif underline disabled:opacity-50"
                >
                  重发验证邮件
                </button>
              )}
            </div>
          )}
          {message && (
            <div className="space-y-2">
              <p className="text-sm text-on-primary-container font-serif bg-primary-container/25 px-3 py-2 rounded-lg">
                {message}
              </p>
              {message.includes('邮箱验证') && mode === 'signup' && (
                <button
                  type="button"
                  onClick={() => void onResendVerification()}
                  disabled={submitting}
                  className="text-xs text-primary font-serif underline disabled:opacity-50"
                >
                  重发验证邮件
                </button>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || !hasSupabaseConfig}
            className={cn(
              'w-full py-3.5 rounded-xl font-serif font-bold text-white bg-primary shadow-md',
              'hover:bg-primary/90 transition-colors disabled:opacity-60 disabled:pointer-events-none'
            )}
          >
            {submitting
              ? '请稍候…'
              : mode === 'signin'
                ? '登录'
                : mode === 'signup'
                  ? '注册'
                  : '发送重置邮件'}
          </button>
        </form>

        <div className="flex flex-col gap-3 text-center text-sm font-serif">
          {mode !== 'signin' && (
            <button
              type="button"
              className="text-primary hover:underline"
              onClick={() => {
                setMode('signin');
                setError(null);
                setMessage(null);
              }}
            >
              返回登录
            </button>
          )}
          {mode === 'signin' && (
            <button
              type="button"
              className="text-outline hover:text-on-surface-variant"
              onClick={() => {
                setMode('signup');
                setError(null);
                setMessage(null);
              }}
            >
              没有账号？注册
            </button>
          )}
          <Link
            to="/"
            className="text-outline hover:text-on-surface-variant inline-flex items-center justify-center gap-1"
          >
            <Icons.ArrowLeft size={16} />
            返回首页
          </Link>
        </div>

        {hasSupabaseConfig && (
          <p className="text-[10px] text-outline font-serif text-center leading-relaxed px-2">
            若登录或验证链接无效，请在 Supabase 控制台 → Authentication → URL Configuration 中，将 Site URL 设为当前站点地址，并把{' '}
            <code className="bg-surface-container px-1 rounded">/login</code>、
            <code className="bg-surface-container px-1 rounded">/auth/reset-password</code> 加入 Redirect URLs。
          </p>
        )}
      </motion.div>
    </main>
  );
};

export default Login;
