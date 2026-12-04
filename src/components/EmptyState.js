import React from 'react';
import { Text, View } from 'react-native';
import useTheme from '../hooks/useTheme';

// Props: icon, title, message, children (mis. tombol aksi)
export default function EmptyState({ icon = '🌱', title, message, children }) {
  const { colors } = useTheme();
  return (
    <View style={{ alignItems: 'center', padding: 32, gap: 8 }}>
      <Text style={{ fontSize: 48 }}>{icon}</Text>
      <Text style={{ fontSize: 18, fontWeight: '700', color: colors.text, textAlign: 'center' }}>{title}</Text>
      {message ? <Text style={{ fontSize: 14, color: colors.muted, textAlign: 'center', marginBottom: 8 }}>{message}</Text> : null}
      {children}
    </View>
  );
}
