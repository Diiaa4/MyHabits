import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import StatCard from '../components/StatCard';
import ProgressBar from '../components/ProgressBar';
import EmptyState from '../components/EmptyState';
import useHabits from '../hooks/useHabits';
import useHabitStats from '../hooks/useHabitStats';
import useTheme from '../hooks/useTheme';
import { CATEGORY_COLORS } from '../theme/colors';
import { dateKey, shortDay } from '../utils/date';

export default function StatsScreen() {
  const { habits, today } = useHabits();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const stats = useHabitStats(habits, today);
  const maxBar = Math.max(1, stats.total);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Header subtitle="Pantau perkembanganmu" title="Statistik" />

        <View style={styles.grid}>
          <StatCard icon="✅" label="Selesai hari ini" value={`${stats.doneToday}/${stats.total}`} />
          <StatCard icon="🔥" label="Streak terbaik" value={`${stats.bestStreak} hari`} color={colors.accent} />
          <StatCard icon="📈" label="Konsistensi 7 hari" value={`${Math.round(stats.weeklyRate * 100)}%`} color="#3A86FF" />
          <StatCard icon="🌱" label="Total kebiasaan" value={stats.total} color="#8338EC" />
        </View>

        <Text style={styles.section}>Kebiasaan selesai per hari</Text>
        <View style={styles.chart}>
          {stats.weekly.map((w) => (
            <View key={dateKey(w.date)} style={styles.barCol}>
              <Text style={styles.barValue}>{w.done}</Text>
              <View style={styles.barTrack}>
                <View style={[styles.bar, { height: `${(w.done / maxBar) * 100}%` }]} />
              </View>
              <Text style={styles.barLabel}>{shortDay(w.date)}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.section}>Konsistensi per kebiasaan</Text>
        {stats.perHabit.length === 0 ? (
          <EmptyState title="Belum ada data" message="Tambahkan kebiasaan di halaman Beranda." />
        ) : (
          stats.perHabit.map((p) => (
            <View key={p.id} style={styles.item}>
              <View style={styles.itemHead}>
                <Text style={styles.itemTitle} numberOfLines={1}>
                  {p.icon} {p.title}
                </Text>
                <Text style={styles.itemRate}>{Math.round(p.rate * 100)}%</Text>
              </View>
              <ProgressBar progress={p.rate} color={CATEGORY_COLORS[p.category]} />
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (c) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: c.bg },
    grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
    section: { fontSize: 17, fontWeight: '700', color: c.text, marginTop: 12, marginBottom: 12 },
    chart: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: c.card, borderRadius: 18, padding: 16, height: 180, borderWidth: 1, borderColor: c.border },
    barCol: { flex: 1, alignItems: 'center' },
    barValue: { fontSize: 12, color: c.muted, marginBottom: 4 },
    barTrack: { flex: 1, width: 18, justifyContent: 'flex-end' },
    bar: { width: '100%', backgroundColor: c.primary, borderRadius: 6 },
    barLabel: { fontSize: 12, color: c.muted, marginTop: 6 },
    item: { backgroundColor: c.card, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: c.border, gap: 8 },
    itemHead: { flexDirection: 'row', justifyContent: 'space-between' },
    itemTitle: { flex: 1, fontSize: 15, fontWeight: '600', color: c.text },
    itemRate: { fontSize: 15, fontWeight: '800', color: c.text },
  });
