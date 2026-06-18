export type ThemeMode = 'light' | 'dark' | 'system';
export type FontSize = 'small' | 'medium' | 'large';
export type GenderOption = '保密' | '男' | '女';

export type AppSettings = {
  profile: {
    displayName: string;
    bio: string;
    gender: GenderOption;
    birthday: string;
  };
  notifications: {
    enabled: boolean;
    dailyReminder: boolean;
    messageAlert: boolean;
    medicineExpiryAlert: boolean;
    practiceReminder: boolean;
    solarTermAlert: boolean;
    reminderTime: string;
  };
  display: {
    theme: ThemeMode;
    fontSize: FontSize;
    reduceMotion: boolean;
  };
  privacy: {
    analyticsEnabled: boolean;
    saveSearchHistory: boolean;
    showProfilePublic: boolean;
  };
  general: {
    language: 'zh-CN';
    wifiOnlyDownload: boolean;
    autoPlayMedia: boolean;
  };
};

const STORAGE_KEY = 'gy:app-settings';

export const DEFAULT_SETTINGS: AppSettings = {
  profile: {
    displayName: '',
    bio: '',
    gender: '保密',
    birthday: '',
  },
  notifications: {
    enabled: true,
    dailyReminder: true,
    messageAlert: true,
    medicineExpiryAlert: true,
    practiceReminder: true,
    solarTermAlert: true,
    reminderTime: '08:00',
  },
  display: {
    theme: 'light',
    fontSize: 'medium',
    reduceMotion: false,
  },
  privacy: {
    analyticsEnabled: true,
    saveSearchHistory: true,
    showProfilePublic: false,
  },
  general: {
    language: 'zh-CN',
    wifiOnlyDownload: false,
    autoPlayMedia: true,
  },
};

function canUseStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function mergeSettings(partial: Partial<AppSettings>): AppSettings {
  return {
    profile: { ...DEFAULT_SETTINGS.profile, ...partial.profile },
    notifications: { ...DEFAULT_SETTINGS.notifications, ...partial.notifications },
    display: { ...DEFAULT_SETTINGS.display, ...partial.display },
    privacy: { ...DEFAULT_SETTINGS.privacy, ...partial.privacy },
    general: { ...DEFAULT_SETTINGS.general, ...partial.general },
  };
}

export function readAppSettings(): AppSettings {
  if (!canUseStorage()) return { ...DEFAULT_SETTINGS };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return mergeSettings(JSON.parse(raw) as Partial<AppSettings>);
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function writeAppSettings(settings: AppSettings) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

export function patchAppSettings(patch: Partial<AppSettings>): AppSettings {
  const current = readAppSettings();
  const next = mergeSettings({ ...current, ...patch });
  writeAppSettings(next);
  return next;
}

export function resolveTheme(mode: ThemeMode): 'light' | 'dark' {
  if (mode === 'system' && typeof window !== 'undefined') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return mode === 'dark' ? 'dark' : 'light';
}

export function applyDisplaySettings(display: AppSettings['display']) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const resolved = resolveTheme(display.theme);
  root.classList.toggle('dark', resolved === 'dark');
  root.dataset.fontSize = display.fontSize;
  root.classList.toggle('reduce-motion', display.reduceMotion);
}

export function clearLocalUserData() {
  if (!canUseStorage()) return;
  const keep = window.localStorage.getItem(STORAGE_KEY);
  const keysToRemove: string[] = [];
  for (let i = 0; i < window.localStorage.length; i += 1) {
    const key = window.localStorage.key(i);
    if (!key || key === STORAGE_KEY) continue;
    if (key.startsWith('gy:')) keysToRemove.push(key);
  }
  keysToRemove.forEach((k) => window.localStorage.removeItem(k));
  if (keep) window.localStorage.setItem(STORAGE_KEY, keep);
}

export const APP_VERSION = '1.0.0';
