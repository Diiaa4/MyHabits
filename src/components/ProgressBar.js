import React, { useEffect, useRef } from 'react';
import { Animated, View } from 'react-native';
import useTheme from '../hooks/useTheme';

// Props: progress (0..1), color, trackColor, height
export default function ProgressBar({ progress = 0, color, trackColor, height = 8 }) {
  const { colors } = useTheme();
  const anim = useRef(new Animated.Value(0)).current; // useRef menyimpan nilai animasi

  useEffect(() => {
    Animated.timing(anim, {
      toValue: Math.min(1, Math.max(0, progress)),
      duration: 400,
      useNativeDriver: false,
    }).start();
  }, [progress, anim]);

  const width = anim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  return (
    <View style={{ width: '100%', height, borderRadius: height / 2, overflow: 'hidden', backgroundColor: trackColor || colors.border }}>
      <Animated.View style={{ width, height: '100%', backgroundColor: color || colors.primary, borderRadius: height / 2 }} />
    </View>
  );
}
