import React from 'react';
import { Text, View } from 'react-native';
import useTheme from '../hooks/useTheme';

// Props: title, subtitle, right (elemen opsional di sisi kanan)
export default function Header({ title, subtitle, right }) {
  const { colors } = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
      <View style={{ flex: 1 }}>
        {subtitle ? <Text style={{ fontSize: 14, color: colors.muted }}>{subtitle}</Text> : null}
        <Text style={{ fontSize: 26, fontWeight: '800', color: colors.text }}>{title}</Text>
      </View>
      {right}
    </View>
  );
}
