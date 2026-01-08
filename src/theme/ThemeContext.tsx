import React, {
  createContext,
  ReactNode,
  useContext,
  useState,
} from 'react';
import { Appearance } from 'react-native';

/* =========================
   TIPOS
========================= */

export type ThemeColors = {
  background: string;
  card: string;
  text: string;
  primary: string;
  border: string;
  muted: string;
};

type ThemeContextData = {
  colors: ThemeColors;
  isDark: boolean;
  toggleTheme: () => void;
};

/* =========================
   TEMAS
========================= */

const lightTheme: ThemeColors = {
  background: '#F8FAFC',
  card: '#FFFFFF',
  text: '#020617',
  primary: '#2563EB',
  border: '#E2E8F0',
  muted: '#64748B',
};

const darkTheme: ThemeColors = {
  background: '#020617',
  card: '#020617',
  text: '#F8FAFC',
  primary: '#38BDF8',
  border: '#1E293B',
  muted: '#94A3B8',
};

/* =========================
   CONTEXTO
========================= */

const ThemeContext = createContext<ThemeContextData | null>(
  null
);

/* =========================
   PROVIDER
========================= */

export function ThemeProvider({
  children,
}: {
  children: ReactNode;
}) {
  const systemTheme =
    Appearance.getColorScheme() === 'dark';

  const [isDark, setIsDark] = useState(systemTheme);

  function toggleTheme() {
    setIsDark(prev => !prev);
  }

  const colors = isDark ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider
      value={{ colors, isDark, toggleTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

/* =========================
   HOOK
========================= */

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error(
      'useTheme must be used within ThemeProvider'
    );
  }
  return context;
}
