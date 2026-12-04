import React, { useMemo, useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import SettingsItem, { SettingsGroup } from '../components/SettingsItem';
import SegmentedControl from '../components/SegmentedControl';
import TimePicker from '../components/TimePicker';
import useAuth from '../hooks/useAuth';
import useTheme from '../hooks/useTheme';
import useReminder from '../hooks/useReminder';
import { notificationsSupported, sendTestNotification } from '../utils/notifications';
import { getFirebaseErrorMessage } from '../utils/firebaseErrors';

const pad = (n) => String(n).padStart(2, '0');

const THEME_OPTIONS = [
  { label: '☀️ Terang', value: 'light' },
  { label: '🌙 Gelap', value: 'dark' },
  { label: '📱 Sistem', value: 'system' },
];

export default function SettingsScreen({ navigation }) {
  const { user, profile, logout } = useAuth();
  const { colors, mode, setMode } = useTheme();
  const { reminder, loading: reminderLoading, saveReminder, clearReminder } = useReminder();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [saving, setSaving] = useState(false);

  // Simpan pengaturan pengingat (menjadwalkan ulang notifikasi)
  const applyReminder = async (next) => {
    setSaving(true);
    try {
      await saveReminder(next);
    } catch (err) {
      Alert.alert('Pengingat', err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleTest = async () => {
    try {
      await sendTestNotification();
      Alert.alert('Notifikasi uji', 'Notifikasi akan muncul dalam 3 detik.');
    } catch (err) {
      Alert.alert('Notifikasi uji', 'Izinkan notifikasi terlebih dulu dengan mengaktifkan pengingat.');
    }
  };

  const doLogout = async () => {
    try {
      await clearReminder();
      await logout();
    } catch (err) {
      Alert.alert('Gagal keluar', getFirebaseErrorMessage(err));
    }
  };

  const confirmLogout = () => {
    if (Platform.OS === 'web') {
      if (window.confirm('Keluar dari akun?')) doLogout();
      return;
    }
    Alert.alert('Keluar', 'Yakin ingin keluar dari akun?', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Keluar', style: 'destructive', onPress: doLogout },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
        <Header subtitle="Atur akun & aplikasi" title="Pengaturan" />

        {/* Kartu profil */}
        <Pressable style={styles.profileCard} onPress={() => navigation.navigate('EditProfile')}>
          <View style={styles.avatar}>
            <Text style={{ fontSize: 34 }}>{profile?.avatar || '🙂'}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{profile?.name || user?.displayName || 'Pengguna'}</Text>
            <Text style={styles.email}>{user?.email}</Text>
            {profile?.bio ? (
              <Text style={styles.bio} numberOfLines={2}>
                {profile.bio}
              </Text>
            ) : null}
          </View>
          <Text style={{ color: colors.muted, fontSize: 22 }}>›</Text>
        </Pressable>

        <SettingsGroup title="Akun">
          <SettingsItem icon="👤" label="Ubah Profil" onPress={() => navigation.navigate('EditProfile')} />
          <SettingsItem icon="🔒" label="Ganti Password" onPress={() => navigation.navigate('ChangePassword')} last />
        </SettingsGroup>

        <SettingsGroup title="Tampilan">
          <View style={{ padding: 16 }}>
            <Text style={styles.itemLabel}>Tema aplikasi</Text>
            <SegmentedControl options={THEME_OPTIONS} value={mode} onChange={setMode} />
          </View>
        </SettingsGroup>

        <SettingsGroup title="Pengingat harian">
          <SettingsItem
            icon="🔔"
            label="Aktifkan pengingat"
            right={
              <Switch
                value={reminder.enabled}
                disabled={!notificationsSupported || reminderLoading || saving}
                onValueChange={(v) => applyReminder({ ...reminder, enabled: v })}
                trackColor={{ true: colors.primary, false: colors.border }}
                thumbColor="#fff"
              />
            }
            last={!reminder.enabled}
          />
          {reminder.enabled ? (
            <View style={{ padding: 16 }}>
              <Text style={styles.itemLabel}>
                Ingatkan setiap hari pukul {pad(reminder.hour)}:{pad(reminder.minute)}
              </Text>
              <TimePicker
                hour={reminder.hour}
                minute={reminder.minute}
                disabled={saving}
                onChange={({ hour, minute }) => applyReminder({ ...reminder, hour, minute })}
              />
              <Pressable onPress={handleTest} style={{ alignSelf: 'center', marginTop: 8 }}>
                <Text style={{ color: colors.primary, fontWeight: '700' }}>Kirim notifikasi uji</Text>
              </Pressable>
            </View>
          ) : null}
          {!notificationsSupported ? <Text style={styles.note}>Notifikasi hanya tersedia di Android/iOS.</Text> : null}
        </SettingsGroup>

        <SettingsGroup title="Lainnya">
          <SettingsItem icon="ℹ️" label="Tentang Aplikasi" onPress={() => navigation.navigate('About')} />
          <SettingsItem icon="🚪" label="Keluar" danger onPress={confirmLogout} last />
        </SettingsGroup>

        <Text style={styles.version}>MyHabit versi 2.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (c) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: c.bg },
    profileCard: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
      backgroundColor: c.card,
      borderRadius: 18,
      padding: 16,
      marginBottom: 24,
      borderWidth: 1,
      borderColor: c.border,
    },
    avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: c.primaryLight, alignItems: 'center', justifyContent: 'center' },
    name: { fontSize: 18, fontWeight: '800', color: c.text },
    email: { fontSize: 14, color: c.muted, marginTop: 2 },
    bio: { fontSize: 13, color: c.text, marginTop: 6 },
    itemLabel: { fontSize: 15, fontWeight: '600', color: c.text, marginBottom: 10 },
    note: { fontSize: 13, color: c.muted, padding: 16, paddingTop: 0 },
    version: { textAlign: 'center', color: c.muted, fontSize: 13, marginTop: 4 },
  });
