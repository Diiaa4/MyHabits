import React from 'react';
import { Pressable, Text, View } from 'react-native';
import useTheme from '../hooks/useTheme';

// Pilihan bersebelahan (mis. Terang / Gelap / Sistem).
// Props: options [{ label, value }], value, onChange(value)
export default function SegmentedControl({ options, value, onChange }) {
  const { colors } = useTheme();
  return (
    <View style={{ flexDirection: 'row', backgroundColor: colors.bg, borderRadius: 12, padding: 4, borderWidth: 1, borderColor: colors.border }}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            style={{ flex: 1, paddingVertical: 8, borderRadius: 9, alignItems: 'center', backgroundColor: active ? colors.primary : 'transparent' }}
          >
            <Text style={{ fontWeight: '700', color: active ? colors.onPrimary : colors.text }}>{opt.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
