import { createContext, useContext, useState, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import { palettes, type Palette } from './tokens';

export type ThemePreference = 'light' | 'dark' | 'system';

type ThemeValue = {
  preference: ThemePreference;
  setPreference: (next: ThemePreference) => void;
  systemScheme: 'light' | 'dark';
  scheme: 'light' | 'dark';
  colors: Palette;
};

const ThemeContext = createContext<ThemeValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const [preference, setPreference] = useState<ThemePreference>('system');
  const scheme = preference === 'system' ? systemScheme : preference;

  return (
    <ThemeContext.Provider value={{ preference, setPreference, systemScheme, scheme, colors: palettes[scheme] }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useTheme ต้องอยู่ภายใน ThemeProvider');
  return value;
}
