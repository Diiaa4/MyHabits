import React from 'react';
import { Text, View } from 'react-native';
import useNow from '../hooks/useNow';
import useTheme from '../hooks/useTheme';
import { formatDate, formatTime, getGreeting } from '../utils/date';

// Jam realtime. Dipisah menjadi komponen sendiri supaya yang di-render ulang tiap detik
// hanya komponen kecil ini, bukan seluruh halaman Beranda.
// Props: name (nama pengguna), showSeconds (boolean)
export default function LiveClock({ name, showSeconds = true }) {
  const { colors } = useTheme();
  const now = useNow(1000);
  const firstName = name ? name.split(' ')[0] : '';

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 14, color: colors.muted }}>
          {getGreeting(now)}
          {firstName ? `, ${firstName}` : ''} 👋
        </Text>
        <Text style={{ fontSize: 13, color: colors.muted, marginTop: 2 }}>{formatDate(now)}</Text>
      </View>
      <View style={{ backgroundColor: colors.primaryLight, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 }}>
        <Text style={{ fontSize: 18, fontWeight: '800', color: colors.primary, fontVariant: ['tabular-nums'] }}>
          {formatTime(now, showSeconds)}
        </Text>
      </View>
    </View>
  );
}
