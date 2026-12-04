import React from 'react';
import { Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import StatsScreen from '../screens/StatsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import HabitFormScreen from '../screens/HabitFormScreen';
import DetailScreen from '../screens/DetailScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import ChangePasswordScreen from '../screens/ChangePasswordScreen';
import AboutScreen from '../screens/AboutScreen';
import useAuth from '../hooks/useAuth';
import useTheme from '../hooks/useTheme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TAB_ICONS = { Beranda: '🏠', Statistik: '📊', Pengaturan: '⚙️' };

// Bottom Tab untuk 3 halaman utama
function MainTabs() {
  const { colors } = useTheme();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.border },
        tabBarLabelStyle: { fontWeight: '600' },
        tabBarIcon: ({ focused }) => <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.5 }}>{TAB_ICONS[route.name]}</Text>,
      })}
    >
      <Tab.Screen name="Beranda" component={HomeScreen} />
      <Tab.Screen name="Statistik" component={StatsScreen} />
      <Tab.Screen name="Pengaturan" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

// Jika belum login → halaman Login/Register. Jika sudah login → aplikasi utama.
export default function AppNavigator() {
  const { user } = useAuth();
  const { colors } = useTheme();

  const screenOptions = {
    headerTintColor: colors.primary,
    headerTitleStyle: { fontWeight: '700', color: colors.text },
    headerStyle: { backgroundColor: colors.bg },
    headerShadowVisible: false,
    contentStyle: { backgroundColor: colors.bg },
  };

  if (!user) {
    return (
      <Stack.Navigator screenOptions={{ ...screenOptions, headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
      </Stack.Navigator>
    );
  }

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
      <Stack.Screen name="HabitForm" component={HabitFormScreen} options={{ title: 'Tambah Kebiasaan', presentation: 'modal' }} />
      <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Detail' }} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} options={{ title: 'Ubah Profil' }} />
      <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} options={{ title: 'Ganti Password' }} />
      <Stack.Screen name="About" component={AboutScreen} options={{ title: 'Tentang Aplikasi' }} />
    </Stack.Navigator>
  );
}
