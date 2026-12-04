import React, { useEffect, useMemo, useState } from 'react';
import { Alert, FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import LiveClock from '../components/LiveClock';
import HabitCard from '../components/HabitCard';
import ProgressBar from '../components/ProgressBar';
import CategoryChip from '../components/CategoryChip';
import EmptyState from '../components/EmptyState';
import CustomButton from '../components/CustomButton';
import useHabits from '../hooks/useHabits';
import useHabitStats from '../hooks/useHabitStats';
import useAuth from '../hooks/useAuth';
import useTheme from '../hooks/useTheme';
import { CATEGORIES, CATEGORY_COLORS } from '../theme/colors';
import { getFirebaseErrorMessage } from '../utils/firebaseErrors';

const QUOTES = [
  'Perubahan besar dimulai dari kebiasaan kecil.',
  'Konsisten lebih penting daripada sempurna.',
  'Sedikit demi sedikit, lama-lama menjadi bukit.',
  'Jangan putus rantainya hari ini 🔗',
  'Dirimu besok berterima kasih atas usahamu hari ini.',
];

export default function HomeScreen({ navigation }) {
  const { habits, today, updateProgress } = useHabits();
  const { profile, user } = useAuth();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { doneToday, total, percentToday } = useHabitStats(habits, today);

  const [filter, setFilter] = useState('Semua');
  const [quoteIndex, setQuoteIndex] = useState(0);

  // useEffect: ganti kutipan tiap 8 detik, bersihkan interval saat halaman ditutup
  useEffect(() => {
    const id = setInterval(() => setQuoteIndex((i) => (i + 1) % QUOTES.length), 8000);
    return () => clearInterval(id);
  }, []);

  const filtered = useMemo(
    () => (filter === 'Semua' ? habits : habits.filter((h) => h.category === filter)),
    [habits, filter]
  );

  const handleIncrement = (id) => {
    updateProgress(id, 1).catch((err) => Alert.alert('Gagal menyimpan', getFirebaseErrorMessage(err)));
  };

  const renderHeader = () => (
    <View>
      <LiveClock name={profile?.name || user?.displayName} />
      <Header title="Kebiasaan Hari Ini" />

      <View style={styles.summary}>
        <Text style={styles.summaryText}>
          {doneToday} dari {total} kebiasaan selesai
        </Text>
        <Text style={styles.summaryPct}>{Math.round(percentToday * 100)}%</Text>
        <ProgressBar progress={percentToday} color={colors.onPrimary} trackColor="rgba(255,255,255,0.3)" height={10} />
        <Text style={styles.quote}>“{QUOTES[quoteIndex]}”</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 8 }}>
        {['Semua', ...CATEGORIES].map((c) => (
          <CategoryChip key={c} label={c} selected={filter === c} color={CATEGORY_COLORS[c]} onPress={() => setFilter(c)} />
        ))}
      </ScrollView>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={
          <EmptyState title="Belum ada kebiasaan di sini" message="Yuk mulai satu kebiasaan baik hari ini.">
            <CustomButton title="Tambah Kebiasaan" onPress={() => navigation.navigate('HabitForm')} />
          </EmptyState>
        }
        renderItem={({ item }) => (
          <HabitCard
            habit={item}
            today={today}
            onPress={() => navigation.navigate('Detail', { habitId: item.id })}
            onIncrement={() => handleIncrement(item.id)}
          />
        )}
      />

      <Pressable style={styles.fab} onPress={() => navigation.navigate('HabitForm')}>
        <Text style={styles.fabText}>＋</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const createStyles = (c) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: c.bg },
    list: { padding: 20, paddingBottom: 100 },
    summary: { backgroundColor: c.primary, borderRadius: 22, padding: 20, marginBottom: 16, gap: 8 },
    summaryText: { color: c.onPrimary, opacity: 0.85, fontSize: 14 },
    summaryPct: { color: c.onPrimary, fontSize: 36, fontWeight: '800' },
    quote: { color: c.onPrimary, opacity: 0.85, fontStyle: 'italic', marginTop: 6 },
    fab: {
      position: 'absolute',
      right: 20,
      bottom: 24,
      width: 60,
      height: 60,
      borderRadius: 30,
      backgroundColor: c.accent,
      alignItems: 'center',
      justifyContent: 'center',
      elevation: 6,
      shadowColor: '#000',
      shadowOpacity: 0.2,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 4 },
    },
    fabText: { color: '#fff', fontSize: 30, fontWeight: '700', marginTop: -2 },
  });
