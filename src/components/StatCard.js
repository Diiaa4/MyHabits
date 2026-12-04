import React from 'react';
import { Text, View } from 'react-native';
import useTheme from '../hooks/useTheme';

// Props: icon, label, value, color
export default function StatCard({ icon, label, value, color }) {
  const { colors } = useTheme();
  return (
    <View
      style={{
        width: '48%',
        backgroundColor: colors.card,
        borderRadius: 18,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: colors.border,
      }}
    >
      <Text style={{ fontSize: 22, marginBottom: 6 }}>{icon}</Text>
      <Text style={{ fontSize: 24, fontWeight: '800', color: color || colors.primary }}>{value}</Text>
      <Text style={{ fontSize: 13, color: colors.muted, marginTop: 2 }}>{label}</Text>
    </View>
  );
}
