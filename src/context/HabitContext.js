import React, { createContext, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { addDoc, collection, deleteDoc, doc, FieldPath, onSnapshot, orderBy, query, updateDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import useAuth from '../hooks/useAuth';
import { dateKey } from '../utils/date';

export const HabitContext = createContext(null);

// Data kebiasaan disimpan di Firestore: users/{uid}/habits/{habitId}
export function HabitProvider({ children }) {
  const { user } = useAuth();
  const [habits, setHabits] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [today, setToday] = useState(dateKey());
  const habitsRef = useRef(habits); // nilai terbaru untuk dipakai di dalam callback
  habitsRef.current = habits;

  // 1) SINKRONISASI REALTIME: setiap perubahan di server langsung masuk ke state
  useEffect(() => {
    if (!user) {
      setHabits([]);
      setIsLoaded(false);
      return undefined;
    }
    setIsLoaded(false);
    const q = query(collection(db, 'users', user.uid, 'habits'), orderBy('createdAt', 'asc'));
    const unsub = onSnapshot(
      q,
      (snap) => {
        setHabits(snap.docs.map((d) => ({ id: d.id, ...d.data(), logs: d.data().logs || {} })));
        setIsLoaded(true);
      },
      (err) => {
        console.warn('Gagal sinkronisasi:', err);
        setIsLoaded(true);
      }
    );
    return unsub;
  }, [user]);

  // 2) WAKTU REALTIME: cek pergantian hari tiap 30 detik dan saat aplikasi kembali aktif
  useEffect(() => {
    const checkDay = () => {
      const now = dateKey();
      setToday((prev) => (prev !== now ? now : prev));
    };
    const id = setInterval(checkDay, 30 * 1000);
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'active') checkDay();
    });
    return () => {
      clearInterval(id);
      sub.remove();
    };
  }, []);

  const habitDoc = useCallback((id) => doc(db, 'users', user.uid, 'habits', id), [user]);

  // Catatan: Firestore langsung memperbarui tampilan secara lokal (latency compensation),
  // jadi fungsi di bawah tidak perlu ditunggu (await) agar aplikasi tetap responsif.
  const addHabit = useCallback(
    (data) => addDoc(collection(db, 'users', user.uid, 'habits'), { ...data, logs: {}, createdAt: Date.now() }),
    [user]
  );

  const updateHabit = useCallback(
    (id, data) => updateDoc(habitDoc(id), { ...data, updatedAt: new Date().toISOString() }),
    [habitDoc]
  );

  const deleteHabit = useCallback((id) => deleteDoc(habitDoc(id)), [habitDoc]);

  // delta +1 / -1 untuk progres hari ini (dibatasi 0..target) + catat jam perubahan
  const updateProgress = useCallback(
    (id, delta) => {
      const habit = habitsRef.current.find((h) => h.id === id);
      if (!habit) return Promise.resolve();
      const now = new Date();
      const key = dateKey(now);
      const current = habit.logs[key] || 0;
      const next = Math.min(habit.target, Math.max(0, current + delta));
      if (next === current) return Promise.resolve();
      // FieldPath dipakai karena kunci tanggal mengandung tanda "-"
      return updateDoc(habitDoc(id), new FieldPath('logs', key), next, 'lastUpdated', now.toISOString());
    },
    [habitDoc]
  );

  const value = useMemo(
    () => ({ habits, isLoaded, today, addHabit, updateHabit, deleteHabit, updateProgress }),
    [habits, isLoaded, today, addHabit, updateHabit, deleteHabit, updateProgress]
  );

  return <HabitContext.Provider value={value}>{children}</HabitContext.Provider>;
}
