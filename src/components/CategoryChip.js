import React from 'react';
import { Pressable, Text } from 'react-native';
import useTheme from '../hooks/useTheme';

// Props: label, selected, onPress, color
export default function CategoryChip({ label, selected, onPress, color }) {
  const { colors } = useTheme();
  const active = color || colors.primary;
  return (
    <Pressable
      onPress={onPress}
      style={{
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 20,
        borderWidth: 1.5,
        marginRight: 8,
        marginBottom: 8,
        backgroundColor: selected ? active : colors.card,
        borderColor: selected ? active : colors.border,
      }}
    >
      <Text style={{ fontSize: 14, fontWeight: '600', color: selected ? '#fff' : colors.text }}>{label}</Text>
    </Pressable>
  );
}
