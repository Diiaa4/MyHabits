import React from 'react';
import { Pressable, Text, View } from 'react-native';
import useTheme from '../hooks/useTheme';

const pad = (n) => String(n).padStart(2, '0');

// Pemilih jam sederhana tanpa library tambahan.
// Props: hour, minute, onChange({ hour, minute }), disabled
export default function TimePicker({ hour, minute, onChange, disabled = false }) {
  const { colors } = useTheme();

  const changeHour = (d) => onChange({ hour: (hour + d + 24) % 24, minute });
  const changeMinute = (d) => onChange({ hour, minute: (minute + d + 60) % 60 });

  const Btn = ({ label, onPress }) => (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      hitSlop={6}
      style={{ width: 40, height: 36, borderRadius: 10, backgroundColor: colors.primaryLight, alignItems: 'center', justifyContent: 'center', opacity: disabled ? 0.5 : 1 }}
    >
      <Text style={{ fontSize: 18, fontWeight: '800', color: colors.primary }}>{label}</Text>
    </Pressable>
  );

  const Column = ({ value, onUp, onDown, caption }) => (
    <View style={{ alignItems: 'center', gap: 6 }}>
      <Btn label="▲" onPress={onUp} />
      <Text style={{ fontSize: 32, fontWeight: '800', color: colors.text, fontVariant: ['tabular-nums'] }}>{pad(value)}</Text>
      <Btn label="▼" onPress={onDown} />
      <Text style={{ fontSize: 12, color: colors.muted }}>{caption}</Text>
    </View>
  );

  return (
    <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 16, paddingVertical: 8 }}>
      <Column value={hour} onUp={() => changeHour(1)} onDown={() => changeHour(-1)} caption="Jam" />
      <Text style={{ fontSize: 32, fontWeight: '800', color: colors.text, marginBottom: 18 }}>:</Text>
      <Column value={minute} onUp={() => changeMinute(5)} onDown={() => changeMinute(-5)} caption="Menit" />
    </View>
  );
}
