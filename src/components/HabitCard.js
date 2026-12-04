import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import ProgressBar from './ProgressBar';
import useTheme from '../hooks/useTheme';
import { CATEGORY_COLORS } from '../theme/colors';
import { todayCount } from '../hooks/useHabitStats';

// Props: habit (objek data), today (tanggal hari ini), onPress (buka detail), onIncrement (tambah progres)
export default function HabitCard({ habit, today, onPress, onIncrement }) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const count = todayCount(habit, today);
  const done = count >= habit.target;
  const color = CATEGORY_COLORS[habit.category] || colors.primary;

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}>
      <View style={[styles.iconBox, { backgroundColor: color + '22' }]}>
        <Text style={styles.icon}>{habit.icon}</Text>
      </View>

      <View style={styles.body}>
        <Text style={[styles.title, done && styles.doneText]} numberOfLines={1}>
          {habit.title}
        </Text>
        <Text style={styles.meta}>
          <Text style={{ color, fontWeight: '700' }}>{habit.category}</Text>
          {'  •  '}
          {count}/{habit.target} {habit.unit}
        </Text>
        <ProgressBar progress={count / habit.target} color={color} height={6} />
      </View>

      <Pressable
        onPress={onIncrement}
        disabled={done}
        hitSlop={8}
        style={[styles.action, { backgroundColor: done ? colors.primary : colors.primaryLight }]}
      >
        <Text style={[styles.actionText, { color: done ? colors.onPrimary : colors.primary }]}>{done ? '✓' : '+'}</Text>
      </Pressable>
    </Pressable>
  );
}

const createStyles = (c) =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: c.card,
      padding: 14,
      borderRadius: 18,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: c.border,
    },
    iconBox: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
    icon: { fontSize: 24 },
    body: { flex: 1, marginHorizontal: 12, gap: 4 },
    title: { fontSize: 16, fontWeight: '700', color: c.text },
    doneText: { textDecorationLine: 'line-through', color: c.muted },
    meta: { fontSize: 13, color: c.muted, marginBottom: 4 },
    action: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
    actionText: { fontSize: 22, fontWeight: '800' },
  });
