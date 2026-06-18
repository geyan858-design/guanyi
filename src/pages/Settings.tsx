import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../contexts/AuthContext';
import { useSettings } from '../contexts/SettingsContext';
import {
  APP_VERSION,
  clearLocalUserData,
  type AppSettings,
  type FontSize,
  type GenderOption,
  type ThemeMode,
} from '../data/appSettings';
import { supabase } from '../lib/supabaseClient';

const GENDERS: GenderOption[] = ['保密', '男', '女'];
const THEMES: { value: ThemeMode; label: string }[] = [
  { value: 'light', label: '浅色' },
  { value: 'dark', label: '深色' },
  { value: 'system', label: '跟随系统' },
];
const FONT_SIZES: { value: FontSize; label: string }[] = [
  { value: 'small', label: '小' },
  { value: 'medium', label: '标准' },
  { value: 'large', label: '大' },
];

const Settings: React.FC = () => {
  const { user } = useAuth();
  const { settings, updateSettings, savedHint } = useSettings();
  const [profileForm, setProfileForm] = useState(settings.profile);
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMessage, setProfileMessage] = useState<string | null>(null);
  const [clearConfirm, setClearConfirm] = useState(false);

  useEffect(() => {
    const fromUser = user?.user_metadata;
    const saved = settings.profile;
    if (fromUser && !saved.displayName && (fromUser.full_name || fromUser.bio)) {
      setProfileForm({
        displayName: (fromUser.full_name as string) ?? '',
        bio: (fromUser.bio as string) ?? '',
        gender: (fromUser.gender as GenderOption) ?? '保密',
        birthday: (fromUser.birthday as string) ?? '',
      });
    } else {
      setProfileForm(saved);
    }
  }, [user?.id, settings.profile]);

  const patch = <K extends keyof AppSettings>(section: K, value: AppSettings[K]) => {
    updateSettings({ [section]: value });
  };

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileMessage(null);
    setProfileSaving(true);
    updateSettings({ profile: profileForm });

    if (user && supabase) {
      const { error } = await supabase.auth.updateUser({
        data: {
          full_name: profileForm.displayName.trim() || undefined,
          bio: profileForm.bio.trim() || undefined,
          gender: profileForm.gender,
          birthday: profileForm.birthday || undefined,
        },
      });
      if (error) {
        setProfileMessage('本地已保存，云端同步失败');
      } else {
        setProfileMessage('资料已保存');
      }
    } else {
      setProfileMessage('资料已保存到本机');
    }
    setProfileSaving(false);
  };

  const handleClearData = () => {
    clearLocalUserData();
    setClearConfirm(false);
    setProfileMessage('本地收藏、打卡与自定义数据已清除');
  };

  const email =
    (user?.user_metadata?.canonical_email as string | undefined) ||
    user?.email ||
    '未登录';

  return (
    <main className="pt-24 pb-32 px-4 max-w-screen-md mx-auto min-h-screen space-y-8">
      <Link to="/profile" className="inline-flex items-center gap-1 text-xs text-outline font-serif hover:text-primary">
        <Icons.ChevronLeft size={14} /> 返回个人中心
      </Link>

      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-bold text-on-surface">系统设置</h1>
          <p className="text-sm text-outline mt-1 font-serif">管理账号、通知、显示与隐私偏好</p>
        </div>
        <AnimatePresence>
          {savedHint && (
            <motion.span
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full shrink-0"
            >
              {savedHint}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* 账号资料 */}
      <SettingSection title="账号资料" icon="User">
        <form onSubmit={handleProfileSave} className="space-y-4">
          <Field label="昵称">
            <input
              value={profileForm.displayName}
              onChange={(e) => setProfileForm((p) => ({ ...p, displayName: e.target.value }))}
              className={inputClass}
              placeholder="养生家"
            />
          </Field>
          <Field label="邮箱">
            <input value={email} readOnly className={cn(inputClass, 'opacity-60 cursor-not-allowed')} />
          </Field>
          <Field label="个人简介">
            <textarea
              value={profileForm.bio}
              onChange={(e) => setProfileForm((p) => ({ ...p, bio: e.target.value }))}
              rows={3}
              className={cn(inputClass, 'resize-none')}
              placeholder="写一句养生心得…"
            />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="性别">
              <select
                value={profileForm.gender}
                onChange={(e) => setProfileForm((p) => ({ ...p, gender: e.target.value as GenderOption }))}
                className={inputClass}
              >
                {GENDERS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="生日">
              <input
                type="date"
                value={profileForm.birthday}
                onChange={(e) => setProfileForm((p) => ({ ...p, birthday: e.target.value }))}
                className={inputClass}
              />
            </Field>
          </div>
          {profileMessage && <p className="text-xs text-primary font-serif">{profileMessage}</p>}
          <button
            type="submit"
            disabled={profileSaving}
            className="w-full py-2.5 rounded-full bg-primary text-white text-sm font-bold hover:opacity-90 disabled:opacity-60"
          >
            {profileSaving ? '保存中…' : '保存资料'}
          </button>
        </form>
      </SettingSection>

      {/* 通知 */}
      <SettingSection title="通知与提醒" icon="Bell">
        <ToggleRow
          label="允许通知"
          desc="关闭后将不再接收任何推送提醒"
          checked={settings.notifications.enabled}
          onChange={(v) =>
            patch('notifications', { ...settings.notifications, enabled: v })
          }
        />
        <ToggleRow
          label="每日养生提醒"
          checked={settings.notifications.dailyReminder}
          disabled={!settings.notifications.enabled}
          onChange={(v) =>
            patch('notifications', { ...settings.notifications, dailyReminder: v })
          }
        />
        <ToggleRow
          label="消息中心提醒"
          checked={settings.notifications.messageAlert}
          disabled={!settings.notifications.enabled}
          onChange={(v) =>
            patch('notifications', { ...settings.notifications, messageAlert: v })
          }
        />
        <ToggleRow
          label="药箱过期预警"
          checked={settings.notifications.medicineExpiryAlert}
          disabled={!settings.notifications.enabled}
          onChange={(v) =>
            patch('notifications', { ...settings.notifications, medicineExpiryAlert: v })
          }
        />
        <ToggleRow
          label="实践打卡提醒"
          checked={settings.notifications.practiceReminder}
          disabled={!settings.notifications.enabled}
          onChange={(v) =>
            patch('notifications', { ...settings.notifications, practiceReminder: v })
          }
        />
        <ToggleRow
          label="节气更替提醒"
          checked={settings.notifications.solarTermAlert}
          disabled={!settings.notifications.enabled}
          onChange={(v) =>
            patch('notifications', { ...settings.notifications, solarTermAlert: v })
          }
        />
        <SelectRow
          label="提醒时间"
          value={settings.notifications.reminderTime}
          disabled={!settings.notifications.enabled}
          options={['06:00', '07:00', '08:00', '09:00', '12:00', '18:00', '20:00', '21:00'].map((t) => ({
            value: t,
            label: t,
          }))}
          onChange={(v) =>
            patch('notifications', { ...settings.notifications, reminderTime: v })
          }
        />
      </SettingSection>

      {/* 显示 */}
      <SettingSection title="显示与外观" icon="Palette">
        <SelectRow
          label="主题模式"
          value={settings.display.theme}
          options={THEMES}
          onChange={(v) => patch('display', { ...settings.display, theme: v as ThemeMode })}
        />
        <SelectRow
          label="字体大小"
          value={settings.display.fontSize}
          options={FONT_SIZES}
          onChange={(v) => patch('display', { ...settings.display, fontSize: v as FontSize })}
        />
        <ToggleRow
          label="减少动画效果"
          desc="降低页面过渡与动效强度"
          checked={settings.display.reduceMotion}
          onChange={(v) => patch('display', { ...settings.display, reduceMotion: v })}
        />
      </SettingSection>

      {/* 隐私 */}
      <SettingSection title="隐私与安全" icon="Shield">
        <ToggleRow
          label="匿名使用统计"
          desc="帮助改进产品体验，不含个人身份信息"
          checked={settings.privacy.analyticsEnabled}
          onChange={(v) => patch('privacy', { ...settings.privacy, analyticsEnabled: v })}
        />
        <ToggleRow
          label="保存搜索历史"
          checked={settings.privacy.saveSearchHistory}
          onChange={(v) => patch('privacy', { ...settings.privacy, saveSearchHistory: v })}
        />
        <ToggleRow
          label="公开个人主页"
          checked={settings.privacy.showProfilePublic}
          onChange={(v) => patch('privacy', { ...settings.privacy, showProfilePublic: v })}
        />
        {!user ? (
          <Link
            to="/login?redirect=/profile/settings"
            className="flex items-center justify-between py-3 text-sm font-serif text-primary"
          >
            登录后可修改密码
            <Icons.ChevronRight size={18} className="text-outline" />
          </Link>
        ) : (
          <Link
            to="/auth/reset-password"
            className="flex items-center justify-between py-3 text-sm font-serif text-on-surface hover:text-primary transition-colors"
          >
            修改登录密码
            <Icons.ChevronRight size={18} className="text-outline" />
          </Link>
        )}
      </SettingSection>

      {/* 通用 */}
      <SettingSection title="通用" icon="Globe">
        <SelectRow
          label="语言"
          value={settings.general.language}
          options={[{ value: 'zh-CN', label: '简体中文' }]}
          onChange={() => {}}
          disabled
        />
        <ToggleRow
          label="仅 Wi-Fi 下载图片"
          checked={settings.general.wifiOnlyDownload}
          onChange={(v) => patch('general', { ...settings.general, wifiOnlyDownload: v })}
        />
        <ToggleRow
          label="自动播放媒体"
          checked={settings.general.autoPlayMedia}
          onChange={(v) => patch('general', { ...settings.general, autoPlayMedia: v })}
        />
      </SettingSection>

      {/* 数据 */}
      <SettingSection title="数据与存储" icon="Database">
        <div className="py-3 space-y-3">
          <p className="text-xs text-outline font-serif leading-relaxed">
            清除本机收藏、打卡记录、自定义药箱等数据。系统设置偏好将保留。
          </p>
          {!clearConfirm ? (
            <button
              type="button"
              onClick={() => setClearConfirm(true)}
              className="w-full py-2.5 rounded-full border border-error/30 text-error text-sm font-bold hover:bg-error/5"
            >
              清除本地数据
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleClearData}
                className="flex-1 py-2.5 rounded-full bg-error text-white text-sm font-bold"
              >
                确认清除
              </button>
              <button
                type="button"
                onClick={() => setClearConfirm(false)}
                className="flex-1 py-2.5 rounded-full border border-outline-variant/30 text-sm font-bold"
              >
                取消
              </button>
            </div>
          )}
        </div>
      </SettingSection>

      {/* 关于 */}
      <SettingSection title="关于" icon="Info">
        <InfoRow label="应用名称" value="观颐" />
        <InfoRow label="版本" value={`v${APP_VERSION}`} />
        <InfoRow label="构建" value="Web · Vite + React" />
        <button
          type="button"
          className="w-full flex items-center justify-between py-3 text-sm font-serif text-on-surface hover:text-primary transition-colors"
        >
          用户协议
          <Icons.ChevronRight size={18} className="text-outline" />
        </button>
        <button
          type="button"
          className="w-full flex items-center justify-between py-3 text-sm font-serif text-on-surface hover:text-primary transition-colors"
        >
          隐私政策
          <Icons.ChevronRight size={18} className="text-outline" />
        </button>
        <button
          type="button"
          className="w-full flex items-center justify-between py-3 text-sm font-serif text-on-surface hover:text-primary transition-colors"
        >
          意见反馈
          <Icons.ChevronRight size={18} className="text-outline" />
        </button>
      </SettingSection>
    </main>
  );
};

const inputClass =
  'w-full px-3 py-2 rounded-lg border border-outline-variant/30 bg-surface-container-low text-on-surface text-sm font-serif';

function SettingSection({
  title,
  icon,
  children,
}: {
  title: string;
  icon: string;
  children: React.ReactNode;
}) {
  const Icon = (Icons as Record<string, React.ComponentType<{ size?: number; className?: string }>>)[icon];
  return (
    <section className="bg-surface-container-low rounded-2xl border border-outline-variant/10 overflow-hidden">
      <div className="flex items-center gap-2 px-5 py-4 border-b border-outline-variant/10">
        {Icon && <Icon size={18} className="text-primary" />}
        <h2 className="font-serif font-bold text-on-surface">{title}</h2>
      </div>
      <div className="px-5 divide-y divide-outline-variant/10">{children}</div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-xs text-outline font-serif">{label}</span>
      {children}
    </label>
  );
}

function ToggleRow({
  label,
  desc,
  checked,
  disabled,
  onChange,
}: {
  label: string;
  desc?: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className={cn('flex items-center justify-between gap-4 py-3', disabled && 'opacity-50')}>
      <div className="min-w-0">
        <p className="text-sm font-serif font-bold text-on-surface">{label}</p>
        {desc && <p className="text-[11px] text-outline mt-0.5">{desc}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative w-11 h-6 rounded-full transition-colors shrink-0',
          checked ? 'bg-primary' : 'bg-outline-variant/40'
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform',
            checked ? 'translate-x-[22px]' : 'translate-x-0.5'
          )}
        />
      </button>
    </div>
  );
}

function SelectRow({
  label,
  value,
  options,
  disabled,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  disabled?: boolean;
  onChange: (v: string) => void;
}) {
  return (
    <div className={cn('flex items-center justify-between gap-4 py-3', disabled && 'opacity-50')}>
      <p className="text-sm font-serif font-bold text-on-surface">{label}</p>
      <select
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className="px-3 py-1.5 rounded-lg border border-outline-variant/30 bg-background text-sm font-serif text-on-surface"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-3 text-sm font-serif">
      <span className="text-on-surface-variant">{label}</span>
      <span className="text-on-surface font-bold">{value}</span>
    </div>
  );
}

export default Settings;
