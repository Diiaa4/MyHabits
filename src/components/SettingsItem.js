import React from 'react';
import { Pressable, Text, View } from 'react-native';
import useTheme from '../hooks/useTheme';

// Satu baris menu di halaman Pengaturan.
// Props: icon, label, value (teks kecil di kanan), right (elemen kanan, mis. Switch), onPress, danger, last
export default function SettingsItem({ icon, label, value, right, onPress, danger = false, last = false }) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderBottomWidth: last ? 0 : 1,
        borderBottomColor: colors.border,
        backgroundColor: pressed ? colors.primaryLight : 'transparent',
      })}
    >
      <Text style={{ fontSize: 20, width: 32 }}>{icon}</Text>
      <Text style={{ flex: 1, fontSize: 16, fontWeight: '600', color: danger ? colors.danger : colors.text }}>{label}</Text>
      {value ? <Text style={{ color: colors.muted, marginRight: 6 }}>{value}</Text> : null}
      {right}
      {onPress && !right ? <Text style={{ color: colors.muted, fontSize: 20 }}>›</Text> : null}
    </Pressable>
  );
}

// Pembungkus grup menu (kartu dengan judul kecil di atasnya)
export function SettingsGroup({ title, children }) {
  const { colors } = useTheme();
  return (
    <View style={{ marginBottom: 20 }}>
      {title ? (
        <Text style={{ fontSize: 13, fontWeight: '700', color: colors.muted, marginBottom: 8, marginLeft: 4, textTransform: 'uppercase' }}>
          {title}
        </Text>
      ) : null}
      <View style={{ backgroundColor: colors.card, borderRadius: 16, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' }}>
        {children}
      </View>
    </View>
  );
}
