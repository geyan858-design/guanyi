import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { cn } from '../lib/utils';
import { getProfileStats } from '../data/userActions';
import { readAppSettings } from '../data/appSettings';
import { LocalOnlyHint } from '../components/LocalOnlyHint';
import { useAuth } from '../contexts/AuthContext';

const Profile: React.FC = () => {
  const { user, signOut } = useAuth();
  const [stats, setStats] = useState({
    favoritesCount: 0,
    doneCount: 0,
    streakDays: 0,
    heatmap: Array.from({ length: 28 }, () => 0),
  });

  const displayName = user?.user_metadata?.full_name as string | undefined;
  const localDisplayName = readAppSettings().profile.displayName.trim();
  const nickname =
    displayName?.trim() ||
    localDisplayName ||
    (user?.email ? user.email.split('@')[0] : null) ||
    '访客';

  useEffect(() => {
    getProfileStats().then(setStats);
  }, [user?.id]);

  return (
    <main className="pt-24 pb-32 px-6 max-w-screen-md mx-auto min-h-screen space-y-12">
      {/* Profile Header */}
      <section className="flex flex-col items-center text-center space-y-4">
        <div className="relative">
          <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-primary to-secondary shadow-2xl flex items-center justify-center overflow-hidden">
            {user ? (
              <div className="w-full h-full rounded-full bg-surface-container-high flex items-center justify-center border-4 border-background">
                <span className="text-4xl font-serif font-bold text-primary">
                  {nickname.slice(0, 1).toUpperCase()}
                </span>
              </div>
            ) : (
              <img
                className="w-full h-full rounded-full object-cover border-4 border-background"
                alt="默认头像"
                referrerPolicy="no-referrer"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcSoVq2t8tdnNeFVOo984xcaNeXh2HBF5Z05vnyI5tEsCxgNMk2IfBWbBsKSJgnM1JzzAczbMgxohHqTxBcCvnBaOIL7hRFhjnamDc9W8OdPC-7oLc2uIfvl1AUwK2bAX7aTUsapT3re8BNTSZfLjw6qpSf-s6O3DmOvhOKnHPG4jSpCchMIEnAdFEtZswSmhWeTzxbu_sxW3yifd-0WLpC4YK5uAnYIXmTLNFsQZX5U_fZcFVpvzoGAWQ_MXnmAS6gAglxmya9Qk5"
              />
            )}
          </div>
          <div className="absolute bottom-0 right-0 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center border-4 border-background shadow-lg">
            <Icons.Camera size={18} />
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-serif font-bold text-on-surface">{nickname}</h2>
          <p className="text-sm text-outline font-serif italic">
            {user ? user.email : '未登录 · 收藏与打卡仅保存在本机'}
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {user ? (
            <button
              type="button"
              onClick={() => void signOut()}
              className="px-4 py-2 rounded-full border border-outline-variant/30 text-sm font-serif text-on-surface-variant hover:bg-surface-container-high transition-colors"
            >
              退出登录
            </button>
          ) : (
            <Link
              to="/login"
              className="px-4 py-2 rounded-full bg-primary text-white text-sm font-serif font-bold hover:bg-primary/90 transition-colors"
            >
              登录 / 注册
            </Link>
          )}
        </div>
        <LocalOnlyHint className="max-w-sm mx-auto text-left" />
        <div className="flex gap-4">
          <div className="px-4 py-1 bg-surface-container-low rounded-full border border-outline-variant/10 flex items-center gap-2">
            <Icons.Award className="text-primary" size={14} />
            <span className="text-xs font-bold text-on-surface-variant">资深养生家</span>
          </div>
          <div className="px-4 py-1 bg-surface-container-low rounded-full border border-outline-variant/10 flex items-center gap-2">
            <Icons.Zap className="text-secondary" size={14} />
            <span className="text-xs font-bold text-on-surface-variant">等级 12</span>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-2 gap-4">
        <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/10 text-center space-y-1">
          <span className="text-[10px] text-outline uppercase font-bold tracking-widest">阅读成就</span>
          <div className="text-2xl font-serif font-bold text-primary">{stats.favoritesCount} 项</div>
        </div>
        <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/10 text-center space-y-1">
          <span className="text-[10px] text-outline uppercase font-bold tracking-widest">经络进度</span>
          <div className="text-2xl font-serif font-bold text-secondary">{stats.doneCount}</div>
        </div>
      </section>

      {/* Streak Heatmap Simulation */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold font-serif">养生坚持</h3>
          <span className="text-xs text-outline font-sans">连续 {stats.streakDays} 天</span>
        </div>
        <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/10">
          <div className="grid grid-cols-7 gap-2">
            {stats.heatmap.map((level, i) => (
              <div 
                key={i} 
                className={cn(
                  "aspect-square rounded-sm transition-all",
                  level >= 3
                    ? "bg-primary shadow-[0_0_10px_rgba(68,102,74,0.5)]"
                    : level > 0
                      ? "bg-primary/40"
                      : "bg-outline-variant/20"
                )}
              ></div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-[10px] text-outline font-bold uppercase tracking-widest">
            <span>2月</span>
            <span>3月</span>
          </div>
        </div>
      </section>

      {/* Menu List */}
      <section className="space-y-2">
        {[
          { label: '我的妙招', icon: 'Sparkles', color: 'text-primary', path: '/profile/doctor-tips' },
          { label: '我的收藏', icon: 'Heart', color: 'text-secondary', path: null },
          { label: '智能药箱', icon: 'Package', color: 'text-primary', path: '/medicine-box' },
          { label: '实践记录', icon: 'Calendar', color: 'text-tertiary', path: '/practice' },
          { label: '系统设置', icon: 'Settings', color: 'text-outline', path: '/profile/settings' },
        ].map((item) => {
          const inner = (
            <div className="flex items-center justify-between p-5 bg-surface-container-low rounded-xl border border-outline-variant/5 hover:bg-surface-container-high transition-colors cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className={cn('w-10 h-10 rounded-lg bg-white flex items-center justify-center shadow-sm', item.color)}>
                  {(Icons as any)[item.icon] && React.createElement((Icons as any)[item.icon], { size: 20 })}
                </div>
                <span className="font-bold font-serif text-on-surface">{item.label}</span>
              </div>
              <Icons.ChevronRight className="text-outline group-hover:text-on-surface transition-colors" size={20} />
            </div>
          );
          return item.path ? (
            <Link key={item.label} to={item.path}>
              {inner}
            </Link>
          ) : (
            <div key={item.label}>{inner}</div>
          );
        })}
      </section>

      {/* Calligraphy Quote */}
      <section className="py-12 flex flex-col items-center text-center space-y-6 opacity-20 hover:opacity-40 transition-opacity cursor-default">
        <div className="vertical-text font-calligraphy text-5xl text-on-surface tracking-widest">
          身心合一
        </div>
        <p className="text-xs font-serif italic">观颐</p>
      </section>
    </main>
  );
};

export default Profile;
