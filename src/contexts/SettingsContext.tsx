import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  applyDisplaySettings,
  patchAppSettings,
  readAppSettings,
  type AppSettings,
} from '../data/appSettings';

type SettingsContextValue = {
  settings: AppSettings;
  updateSettings: (patch: Partial<AppSettings>) => void;
  savedHint: string | null;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(() => readAppSettings());
  const [savedHint, setSavedHint] = useState<string | null>(null);

  useEffect(() => {
    applyDisplaySettings(settings.display);
  }, [settings.display]);

  useEffect(() => {
    if (settings.display.theme !== 'system') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => applyDisplaySettings(settings.display);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [settings.display]);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    const next = patchAppSettings(patch);
    setSettings(next);
    setSavedHint('已保存');
    window.setTimeout(() => setSavedHint(null), 1800);
  }, []);

  const value = useMemo(
    () => ({ settings, updateSettings, savedHint }),
    [settings, updateSettings, savedHint]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error('useSettings must be used within SettingsProvider');
  }
  return ctx;
}
