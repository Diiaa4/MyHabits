import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DarkTheme, DefaultTheme } from '@react-navigation/native';
import { DARK, LIGHT } from '../theme/colors';

export const ThemeContext = createContext(null);

const STORAGE_KEY = '@myhabit/theme';

// mode: 'light' | 'dark' | 'system' (mengikuti pengaturan HP)
export function ThemeProvider({ children }) {
  const systemScheme = useColorScheme();
  const [mode, setModeState] = useState('system');
  const [ready, setReady] = useState(false);

  // Muat pilihan tema yang tersimpan di perangkat
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((v) => {
        if (v === 'light' || v === 'dark' || v === 'system') setModeState(v);
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  const setMode = useCallback((m) => {
    setModeState(m);
    AsyncStorage.setItem(STORAGE_KEY, m).catch(() => {});
  }, []);

  const isDark = mode === 'system' ? systemScheme === 'dark' : mode === 'dark';

  const value = useMemo(() => {
    const colors = isDark ? DARK : LIGHT;
    const base = isDark ? DarkTheme : DefaultTheme;
    // Tema untuk React Navigation (header, tab bar, latar belakang)
    const navTheme = {
      ...base,
      colors: {
        ...base.colors,
        primary: colors.primary,
        background: colors.bg,
        card: colors.card,
        text: colors.text,
        border: colors.border,
        notification: colors.accent,
      },
    };
    return { mode, setMode, isDark, colors, navTheme, ready };
  }, [mode, setMode, isDark, ready]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
