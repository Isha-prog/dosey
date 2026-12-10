import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const ThemeContext = createContext(null);

const initial = () => {
  const saved = localStorage.getItem('dosey_theme');
  if (saved) return saved;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(initial);

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme);
    localStorage.setItem('dosey_theme', theme);
  }, [theme]);

  const value = useMemo(() => {
    const dark = theme === 'dark';
    return {
      theme,
      toggle: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
      // Colours for Recharts, which can't read CSS variables
      chart: {
        grid: dark ? '#26344d' : '#e3e9f0',
        tick: dark ? '#8d9bb3' : '#6b7a90',
        tooltipBg: dark ? '#17233a' : '#ffffff',
        tooltipBorder: dark ? '#2b3a55' : '#dde4ec',
        text: dark ? '#e7edf6' : '#1b2638',
        primary: '#12877f',
        amber: '#e3a018',
        coral: '#d9534f',
        blue: '#3b6fd8',
        violet: '#8a63d2',
        muted: dark ? '#3a4a66' : '#cfd8e3',
      },
    };
  }, [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
