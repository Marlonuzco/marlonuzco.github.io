import type { ReactNode } from 'react';

import { useEffect, useState } from 'react';

import type { Theme } from '@/services/i18n/types';

import { readStorage, THEME_KEY, writeStorage } from '@/services/preferences';

import { ThemeContext } from './theme';

const isTheme = (value: null | string | undefined): value is Theme =>
  value === 'dark' || value === 'light';

const readInitialTheme = (): Theme => {
  const current = document.documentElement.dataset.theme;

  if (isTheme(current)) {
    return current;
  }

  const stored = readStorage(THEME_KEY);

  return isTheme(stored) ? stored : 'dark';
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Solo el cambio del visitante se guarda: la primera visita no fija ninguna preferencia.
  const toggleTheme = () => {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';

    setTheme(nextTheme);
    writeStorage(THEME_KEY, nextTheme);
  };

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
};
