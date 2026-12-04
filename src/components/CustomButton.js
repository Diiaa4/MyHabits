import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import useTheme from '../hooks/useTheme';

// Props: title, onPress, variant ('primary' | 'outline' | 'danger'), disabled, loading, style
export default function CustomButton({ title, onPress, variant = 'primary', disabled = false, loading = false, style }) {
  const { colors } = useTheme();
  const v = {
    primary: { bg: colors.primary, border: colors.primary, text: colors.onPrimary },
    outline: { bg: 'transparent', border: colors.primary, text: colors.primary },
    danger: { bg: 'transparent', border: colors.danger, text: colors.danger },
  }[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: v.bg, borderColor: v.border },
        (pressed || disabled || loading) && { opacity: 0.6 },
        style,
      ]}
    >
      {loading ? <ActivityIndicator color={v.text} /> : <Text style={[styles.text, { color: v.text }]}>{title}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { paddingVertical: 14, paddingHorizontal: 18, borderRadius: 14, borderWidth: 1.5, alignItems: 'center', minHeight: 52, justifyContent: 'center' },
  text: { fontSize: 16, fontWeight: '700' },
});
