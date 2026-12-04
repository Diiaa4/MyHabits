import { useCallback, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { cancelReminder, ensurePermission, scheduleDailyReminder } from '../utils/notifications';

const STORAGE_KEY = '@myhabit/reminder';
const DEFAULT = { enabled: false, hour: 20, minute: 0 };

// Custom Hook: pengaturan pengingat harian (disimpan per perangkat karena notifikasinya lokal)
export default function useReminder() {
  const [reminder, setReminder] = useState(DEFAULT);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((json) => {
        if (json) setReminder({ ...DEFAULT, ...JSON.parse(json) });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // Simpan pengaturan baru lalu jadwalkan / batalkan notifikasi
  const saveReminder = useCallback(async (next) => {
    if (next.enabled) {
      const granted = await ensurePermission();
      if (!granted) throw new Error('Izin notifikasi ditolak. Aktifkan izin notifikasi untuk Expo Go / MyHabit di pengaturan HP.');
      await scheduleDailyReminder(next.hour, next.minute);
    } else {
      await cancelReminder();
    }
    setReminder(next);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }, []);

  // Dipakai saat logout
  const clearReminder = useCallback(async () => {
    await cancelReminder();
    setReminder(DEFAULT);
    await AsyncStorage.removeItem(STORAGE_KEY);
  }, []);

  return { reminder, loading, saveReminder, clearReminder };
}
