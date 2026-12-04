import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

// Custom Hook: warna aktif (terang/gelap) dan pengatur mode tema
export default function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme harus dipakai di dalam <ThemeProvider>');
  return ctx;
}
