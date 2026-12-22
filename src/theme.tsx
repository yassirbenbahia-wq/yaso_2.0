import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

const dark = { bg: '#080D19', card: '#121C2D', text: '#FFFFFF', muted: '#9AA8BF', primary: '#168BFF', accent: '#65C5FF', danger: '#FF7A85' };
const light: typeof dark = { bg: '#F5F9FF', card: '#FFFFFF', text: '#080D19', muted: '#526078', primary: '#0A6FD6', accent: '#0A6FD6', danger: '#B42335' };
const Ctx = createContext({ c: dark, isDark: true, toggle: () => {} });
export const useTheme = () => useContext(Ctx);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setDark] = useState(true);
  useEffect(() => { AsyncStorage.getItem('theme').then(v => v && setDark(v === 'dark')).catch(console.warn); }, []);
  const toggle = () => {
    setDark(!isDark);
    AsyncStorage.setItem('theme', isDark ? 'light' : 'dark').catch(console.warn);
  };
  return <Ctx.Provider value={{ c: isDark ? dark : light, isDark, toggle }}>{children}</Ctx.Provider>;
}
