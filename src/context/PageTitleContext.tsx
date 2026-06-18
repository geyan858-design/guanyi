import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

type PageTitleContextValue = {
  overrideTitle: string | null;
  setOverrideTitle: (title: string | null) => void;
};

const PageTitleContext = createContext<PageTitleContextValue | null>(null);

export const PageTitleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [overrideTitle, setOverrideTitleState] = useState<string | null>(null);
  const setOverrideTitle = useCallback((title: string | null) => {
    setOverrideTitleState(title);
  }, []);
  const value = useMemo(
    () => ({ overrideTitle, setOverrideTitle }),
    [overrideTitle, setOverrideTitle]
  );
  return <PageTitleContext.Provider value={value}>{children}</PageTitleContext.Provider>;
};

export function usePageTitle() {
  const ctx = useContext(PageTitleContext);
  if (!ctx) {
    throw new Error('usePageTitle must be used within PageTitleProvider');
  }
  return ctx;
}
