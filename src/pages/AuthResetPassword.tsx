import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { hasSupabaseConfig, supabase } from '../lib/supabaseClient';
import { cn } from '../lib/utils';

/**
 * 从邮件中的「重置密码」链接进入；Supabase 会在 URL 中带 token，客户端 detectSessionInUrl 会建立会话。
 */
const AuthResetPassword: React.FC = () => {
  const navigate = useNavigate();
  const { updatePassword } = useAuth();
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!supabase) {
      setReady(false);
      return;
    }
    let cancelled = false;
    const check = () => {
      supabase.auth.getSession().then(({ data }) => {
        if (cancelled) return;
        setReady(Boolean(data.session));
      });
    };
    check();
    const t = window.setTimeout(check, 800);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    if (password.length < 6) {
      setError('新密码至少 6 位');
      return;
    }
    if (password !== confirm) {
      setError('两次输入的密码不一致');
      return;
    }
    setSubmitting(true);
    const { error: err } = await updatePassword(password);
    setSubmitting(false);
    if (err) {
      setError(err.message);
      return;
    }
    setMessage('密码已更新，正在进入个人中心…');
    window.setTimeout(() => navigate('/profile', { replace: true }), 600);
  };

  if (!hasSupabaseConfig) {
    return (
      <main className="pt-24 pb-32 px-6 max-w-md mx-auto min-h-screen">
        <p className="text-sm text-outline font-serif">未配置 Supabase，无法使用密码重置。</p>
        <Link to="/login" className="mt-4 inline-block text-primary text-sm font-serif">
          返回登录
        </Link>
      </main>
    );
  }

  return (
    <main className="pt-24 pb-32 px-6 max-w-md mx-auto min-h-screen">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary mb-2">
            <Icons.KeyRound size={28} />
          </div>
          <h1 className="text-2xl font-serif font-bold text-on-surface">设置新密码</h1>
          <p className="text-sm text-on-surface-variant font-serif">
            请通过邮箱中的重置链接打开本页；若链接已过期，请返回登录页重新申请。
          </p>
        </div>

        {!ready ? (
          <p className="text-sm text-outline font-serif text-center">正在验证链接…</p>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-outline uppercase tracking-widest mb-2">
                新密码
              </label>
              <input
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-outline-variant/30 bg-surface-container-low font-serif focus:outline-none focus:ring-2 focus:ring-primary/40"
                placeholder="至少 6 位"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-outline uppercase tracking-widest mb-2">
                确认新密码
              </label>
              <input
                type="password"
                autoComplete="new-password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-outline-variant/30 bg-surface-container-low font-serif focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>
            {error && (
              <p className="text-sm text-error font-serif bg-error-container/30 px-3 py-2 rounded-lg">{error}</p>
            )}
            {message && (
              <p className="text-sm text-primary font-serif bg-primary-container/25 px-3 py-2 rounded-lg">{message}</p>
            )}
            <button
              type="submit"
              disabled={submitting}
              className={cn(
                'w-full py-3.5 rounded-xl font-serif font-bold text-white bg-primary shadow-md',
                'hover:bg-primary/90 transition-colors disabled:opacity-60'
              )}
            >
              {submitting ? '保存中…' : '保存新密码'}
            </button>
          </form>
        )}

        <div className="text-center">
          <Link to="/login" className="text-sm text-primary font-serif hover:underline inline-flex items-center gap-1">
            <Icons.ArrowLeft size={16} />
            返回登录
          </Link>
        </div>
      </motion.div>
    </main>
  );
};

export default AuthResetPassword;
