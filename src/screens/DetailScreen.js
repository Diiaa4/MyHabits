import React, { useLayoutEffect, useMemo } from 'react';
import { Alert, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import ProgressBar from '../components/ProgressBar';
import CustomButton from '../components/CustomButton';
import EmptyState from '../components/EmptyState';
import useHabits from '../hooks/useHabits';
import useTheme from '../hooks/useTheme';
import { isDone, streakOf, todayCount } from '../hooks/useHabitStats';
import { CATEGORY_COLORS } from '../theme/colors';
import { dateKey, formatLastUpdated, lastNDays, shortDay } from '../utils/date';
import { getFirebaseErrorMessage } from '../utils/firebaseErrors';

export default function DetailScreen({ route, navigation }) {
  const { habitId } = route.params; // data dikirim dari halaman sebelumnya lewat params
  const { habits, today, updateProgress, deleteHabit } = useHabits();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const habit = habits.find((h) => h.id === habitId);

  // Ubah judul header sesuai nama kebiasaan
  useLayoutEffect(() => {
    if (habit) navigation.setOptions({ title: habit.title });
  }, [navigation, habit?.title]);

  if (!habit) {
    return (
      <View style={styles.container}>
        <EmptyState icon="🗑️" title="Kebiasaan tidak ditemukan">
          <CustomButton title="Kembali" onPress={() => navigation.goBack()} />
        </EmptyState>
      </View>
    );
  }

  const color = CATEGORY_COLORS[habit.category] || colors.primary;
  const count = todayCount(habit, today);
  const streak = streakOf(habit);
  const showError = (err) => Alert.alert('Gagal menyimpan', getFirebaseErrorMessage(err));

  const doDelete = () => {
    navigation.goBack();
    deleteHabit(habit.id).catch(showError);
  };

  const confirmDelete = () => {
    const msg = `Hapus "${habit.title}"? Riwayatnya juga akan hilang.`;
    if (Platform.OS === 'web') {
      if (window.confirm(msg)) doDelete();
      return;
    }
    Alert.alert('Hapus kebiasaan', msg, [
      { text: 'Batal', style: 'cancel' },
      { text: 'Hapus', style: 'destructive', onPress: doDelete },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <View style={[styles.hero, { backgroundColor: color + '20' }]}>
        <Text style={styles.heroIcon}>{habit.icon}</Text>
        <Text style={[styles.category, { color }]}>{habit.category}</Text>
        <Text style={styles.count}>
          {count}
          <Text style={styles.countTarget}>
            {' '}/ {habit.target} {habit.unit}
          </Text>
        </Text>
        <ProgressBar progress={count / habit.target} color={color} height={12} />
        <Text style={styles.streak}>🔥 Streak {streak} hari</Text>
        <Text style={styles.lastUpdated}>🕒 Terakhir dicatat: {formatLastUpdated(habit.lastUpdated)}</Text>
      </View>

      <View style={styles.row}>
        <CustomButton title="− Kurangi" variant="outline" onPress={() => updateProgress(habit.id, -1).catch(showError)} style={{ flex: 1 }} disabled={count === 0} />
        <View style={{ width: 12 }} />
        <CustomButton title="+ Tambah" onPress={() => updateProgress(habit.id, 1).catch(showError)} style={{ flex: 1 }} disabled={count >= habit.target} />
      </View>

      <Text style={styles.section}>7 hari terakhir</Text>
      <View style={styles.week}>
        {lastNDays(7).map((d) => {
          const ok = isDone(habit, dateKey(d));
          return (
            <View key={dateKey(d)} style={styles.dayCol}>
              <View style={[styles.dot, ok ? { backgroundColor: color } : { borderWidth: 2, borderColor: colors.border }]}>
                {ok ? <Text style={styles.dotCheck}>✓</Text> : null}
              </View>
              <Text style={styles.dayText}>{shortDay(d)}</Text>
            </View>
          );
        })}
      </View>

      <CustomButton
        title="✏️  Ubah Kebiasaan"
        variant="outline"
        onPress={() => navigation.navigate('HabitForm', { habitId: habit.id })}
        style={{ marginTop: 28 }}
      />
      <CustomButton title="Hapus Kebiasaan" variant="danger" onPress={confirmDelete} style={{ marginTop: 12 }} />
    </ScrollView>
  );
}

const createStyles = (c) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: c.bg },
    hero: { borderRadius: 22, padding: 20, alignItems: 'center', gap: 8, marginBottom: 16 },
    heroIcon: { fontSize: 56 },
    category: { fontWeight: '700', fontSize: 14 },
    count: { fontSize: 44, fontWeight: '800', color: c.text },
    countTarget: { fontSize: 18, fontWeight: '600', color: c.muted },
    streak: { fontSize: 15, fontWeight: '700', color: c.text, marginTop: 4 },
    lastUpdated: { fontSize: 13, color: c.muted },
    row: { flexDirection: 'row' },
    section: { fontSize: 17, fontWeight: '700', color: c.text, marginTop: 24, marginBottom: 12 },
    week: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: c.card, borderRadius: 18, padding: 16, borderWidth: 1, borderColor: c.border },
    dayCol: { alignItems: 'center', gap: 6 },
    dot: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
    dotCheck: { color: '#fff', fontWeight: '800' },
    dayText: { fontSize: 12, color: c.muted },
  });
