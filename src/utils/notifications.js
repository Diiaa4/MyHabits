// Notifikasi lokal untuk pengingat harian (expo-notifications).
// Notifikasi lokal tetap berfungsi di Expo Go dan tidak butuh server.
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

export const notificationsSupported = Platform.OS !== 'web';

const CHANNEL_ID = 'daily-reminder';

// Tampilkan notifikasi juga saat aplikasi sedang dibuka
if (notificationsSupported) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

async function ensureChannel() {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: 'Pengingat harian',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
}

// Minta izin notifikasi; true jika diizinkan
export async function ensurePermission() {
  if (!notificationsSupported) return false;
  await ensureChannel();
  let { status } = await Notifications.getPermissionsAsync();
  if (status !== 'granted') {
    ({ status } = await Notifications.requestPermissionsAsync());
  }
  return status === 'granted';
}

const CONTENT = {
  title: 'Waktunya cek kebiasaan baik 🌱',
  body: 'Sudah centang kebiasaanmu hari ini? Yuk jaga streak-mu di MyHabit!',
  sound: true,
};

// Jadwalkan notifikasi setiap hari pada jam:menit tertentu
export async function scheduleDailyReminder(hour, minute) {
  await Notifications.cancelAllScheduledNotificationsAsync();
  return Notifications.scheduleNotificationAsync({
    content: CONTENT,
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour,
      minute,
      channelId: CHANNEL_ID,
    },
  });
}

export async function cancelReminder() {
  if (!notificationsSupported) return;
  await Notifications.cancelAllScheduledNotificationsAsync();
}

// Notifikasi uji: muncul 3 detik setelah tombol ditekan
export async function sendTestNotification() {
  return Notifications.scheduleNotificationAsync({
    content: CONTENT,
    trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 3, channelId: CHANNEL_ID },
  });
}
