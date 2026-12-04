import { useMemo } from 'react';
import { dateKey, lastNDays } from '../utils/date';

export const todayCount = (habit, key = dateKey()) => Math.min(habit.target, habit.logs[key] || 0);

export const isDone = (habit, key = dateKey()) => (habit.logs[key] || 0) >= habit.target;

// Hitung hari berturut-turut kebiasaan diselesaikan
export const streakOf = (habit) => {
  let streak = 0;
  const d = new Date();
  // hari ini yang belum selesai tidak memutus streak
  if (!isDone(habit, dateKey(d))) d.setDate(d.getDate() - 1);
  while (isDone(habit, dateKey(d))) {
    streak += 1;
    d.setDate(d.getDate() - 1);
  }
  return streak;
};

// Custom Hook: menghitung statistik. `today` ikut menjadi dependency,
// sehingga statistik dihitung ulang otomatis saat hari berganti (realtime).
export default function useHabitStats(habits, today = dateKey()) {
  return useMemo(() => {
    const total = habits.length;
    const doneToday = habits.filter((h) => isDone(h, today)).length;
    const week = lastNDays(7);

    const weekly = week.map((d) => ({
      date: d,
      done: habits.filter((h) => isDone(h, dateKey(d))).length,
    }));

    const perHabit = habits.map((h) => ({
      id: h.id,
      title: h.title,
      icon: h.icon,
      category: h.category,
      rate: week.filter((d) => isDone(h, dateKey(d))).length / 7,
      streak: streakOf(h),
    }));

    const bestStreak = perHabit.reduce((max, p) => Math.max(max, p.streak), 0);
    const weeklyRate = total ? weekly.reduce((s, w) => s + w.done, 0) / (total * 7) : 0;

    return { total, doneToday, percentToday: total ? doneToday / total : 0, weekly, perHabit, bestStreak, weeklyRate };
  }, [habits, today]);
}
