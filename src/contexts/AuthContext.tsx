import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabaseClient';
import { mapAuthErrorMessage } from '../lib/authErrors';
import {
  authEmailForSlot,
  loginAuthEmailCandidates,
  normalizeCanonicalEmail,
} from '../lib/authEmailSlots';
import { getAuthSiteUrl } from '../lib/authSiteUrl';

const AUTH_CONFIG_ERROR = {
  message:
    '请先在项目根目录 `.env` 配置 VITE_SUPABASE_URL 与 VITE_SUPABASE_ANON_KEY（需以 VITE_ 开头），保存后重启 npm run dev。',
};

export type SignUpResult = {
  error: { message: string } | null;
  /** 项目开启「邮箱验证」且未自动登录时为 true */
  needsEmailConfirmation: boolean;
};

type AuthContextValue = {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: { message: string } | null }>;
  signUp: (
    email: string,
    password: string,
    options?: { fullName?: string }
  ) => Promise<SignUpResult>;
  signOut: () => Promise<void>;
  resetPasswordForEmail: (email: string) => Promise<{ error: { message: string } | null }>;
  resendSignupConfirmation: (email: string) => Promise<{ error: { message: string } | null }>;
  updatePassword: (newPassword: string) => Promise<{ error: { message: string } | null }>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    let mounted = true;

    supabase.auth
      .getSession()
      .then(({ data: { session: s } }) => {
        if (!mounted) return;
        setSession(s);
        setUser(s?.user ?? null);
      })
      .catch(() => {
        if (!mounted) return;
        setSession(null);
        setUser(null);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
      setUser(s?.user ?? null);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    if (!supabase) return { error: AUTH_CONFIG_ERROR };
    const canonical = normalizeCanonicalEmail(email);
    const candidates = loginAuthEmailCandidates(canonical);
    let lastMessage = '邮箱或密码不正确';
    for (const authEmail of candidates) {
      const { error } = await supabase.auth.signInWithPassword({ email: authEmail, password });
      if (!error) {
        return { error: null };
      }
      lastMessage = mapAuthErrorMessage(error.message);
      const lower = error.message.toLowerCase();
      if (!lower.includes('invalid login credentials')) {
        return { error: { message: lastMessage } };
      }
    }
    return { error: { message: lastMessage } };
  }, []);

  const signUp = useCallback(
    async (email: string, password: string, options?: { fullName?: string }): Promise<SignUpResult> => {
      if (!supabase) return { error: AUTH_CONFIG_ERROR, needsEmailConfirmation: false };
      const site = getAuthSiteUrl();
      const emailRedirectTo = site ? `${site}/login` : undefined;
      const fullName = options?.fullName?.trim();
      const canonical = normalizeCanonicalEmail(email);

      const { data: slotCount, error: slotErr } = await supabase.rpc('get_canonical_email_slot_count', {
        p_email: canonical,
      });
      if (slotErr) {
        return { error: { message: mapAuthErrorMessage(slotErr.message) }, needsEmailConfirmation: false };
      }
      const used = typeof slotCount === 'number' ? slotCount : 0;
      if (used >= 3) {
        return {
          error: { message: '该邮箱已注册 3 个账号，无法继续注册，请直接登录或更换邮箱' },
          needsEmailConfirmation: false,
        };
      }
      const nextSlot = (used + 1) as 1 | 2 | 3;
      const authEmail = authEmailForSlot(canonical, nextSlot);

      const { data, error } = await supabase.auth.signUp({
        email: authEmail,
        password,
        options: {
          emailRedirectTo,
          data: {
            ...(fullName ? { full_name: fullName } : {}),
            canonical_email: canonical,
          },
        },
      });
      if (error) {
        return { error: { message: mapAuthErrorMessage(error.message) }, needsEmailConfirmation: false };
      }
      const needsEmailConfirmation = Boolean(!data.session);
      return { error: null, needsEmailConfirmation };
    },
    []
  );

  const signOut = useCallback(async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  }, []);

  const resetPasswordForEmail = useCallback(async (email: string) => {
    if (!supabase) return { error: AUTH_CONFIG_ERROR };
    const site = getAuthSiteUrl();
    const redirectTo = site ? `${site}/auth/reset-password` : undefined;
    const candidates = loginAuthEmailCandidates(normalizeCanonicalEmail(email));
    let lastError: { message: string } | null = null;
    for (const authEmail of candidates) {
      const { error } = await supabase.auth.resetPasswordForEmail(authEmail, { redirectTo });
      if (!error) return { error: null };
      lastError = { message: mapAuthErrorMessage(error.message) };
    }
    return { error: lastError };
  }, []);

  const resendSignupConfirmation = useCallback(async (email: string) => {
    if (!supabase) return { error: AUTH_CONFIG_ERROR };
    const site = getAuthSiteUrl();
    const emailRedirectTo = site ? `${site}/login` : undefined;
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email,
      options: emailRedirectTo ? { emailRedirectTo } : undefined,
    });
    return {
      error: error ? { message: mapAuthErrorMessage(error.message) } : null,
    };
  }, []);

  const updatePassword = useCallback(async (newPassword: string) => {
    if (!supabase) return { error: AUTH_CONFIG_ERROR };
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    return {
      error: error ? { message: mapAuthErrorMessage(error.message) } : null,
    };
  }, []);

  const value = useMemo(
    () => ({
      user,
      session,
      loading,
      signIn,
      signUp,
      signOut,
      resetPasswordForEmail,
      resendSignupConfirmation,
      updatePassword,
    }),
    [
      user,
      session,
      loading,
      signIn,
      signUp,
      signOut,
      resetPasswordForEmail,
      resendSignupConfirmation,
      updatePassword,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
