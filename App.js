import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from './src/context/ThemeContext';
import { AuthProvider } from './src/context/AuthContext';
import { HabitProvider } from './src/context/HabitContext';
import AppNavigator from './src/navigation/AppNavigator';
import useTheme from './src/hooks/useTheme';
import useAuth from './src/hooks/useAuth';
import useHabits from './src/hooks/useHabits';

// Tampilkan layar memuat sampai tema, status login, dan data dari server siap
function Root() {
  const { colors, isDark, navTheme, ready } = useTheme();
  const { user, initializing } = useAuth();
  const { isLoaded } = useHabits();
  const loading = !ready || initializing || (user && !isLoaded);

  return (
    <>
      {loading ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg, gap: 12 }}>
          <Text style={{ fontSize: 48 }}>🌱</Text>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={{ color: colors.muted }}>{user ? 'Menyinkronkan data…' : 'Memuat MyHabit…'}</Text>
        </View>
      ) : (
        <NavigationContainer theme={navTheme}>
          <AppNavigator />
        </NavigationContainer>
      )}
      <StatusBar style={isDark ? 'light' : 'dark'} />
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AuthProvider>
          <HabitProvider>
            <Root />
          </HabitProvider>
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
