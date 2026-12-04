import { useContext } from 'react';
import { HabitContext } from '../context/HabitContext';

// Custom Hook: akses state & aksi kebiasaan dari komponen mana pun
export default function useHabits() {
  const ctx = useContext(HabitContext);
  if (!ctx) throw new Error('useHabits harus dipakai di dalam <HabitProvider>');
  return ctx;
}
