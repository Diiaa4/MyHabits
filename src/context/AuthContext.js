import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  EmailAuthProvider,
  onAuthStateChanged,
  reauthenticateWithCredential,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updatePassword,
  updateProfile,
} from 'firebase/auth';
import { collection, doc, onSnapshot, serverTimestamp, setDoc, updateDoc, writeBatch } from 'firebase/firestore';
import { auth, db } from '../config/firebase';

export const AuthContext = createContext(null);

// Kebiasaan awal untuk pengguna baru
const STARTER_HABITS = [
  { title: 'Minum air putih', category: 'Kesehatan', icon: '💧', target: 8, unit: 'gelas' },
  { title: 'Membaca buku 15 menit', category: 'Belajar', icon: '📚', target: 1, unit: 'sesi' },
  { title: 'Berdoa & bersyukur', category: 'Ibadah', icon: '🤲', target: 1, unit: 'kali' },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // user dari Firebase Auth
  const [profile, setProfile] = useState(null); // dokumen users/{uid} di Firestore
  const [initializing, setInitializing] = useState(true);

  // 1) Pantau status login (tetap login setelah aplikasi ditutup berkat persistence)
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setInitializing(false);
    });
    return unsub;
  }, []);

  // 2) Profil realtime dari Firestore
  useEffect(() => {
    if (!user) {
      setProfile(null);
      return undefined;
    }
    const unsub = onSnapshot(
      doc(db, 'users', user.uid),
      (snap) => setProfile(snap.exists() ? snap.data() : null),
      (err) => console.warn('Gagal memuat profil:', err)
    );
    return unsub;
  }, [user]);

  const register = useCallback(async ({ name, email, password }) => {
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    await updateProfile(cred.user, { displayName: name.trim() });
    await setDoc(doc(db, 'users', cred.user.uid), {
      name: name.trim(),
      email: email.trim(),
      avatar: '🙂',
      bio: '',
      createdAt: serverTimestamp(),
    });
    // Tambahkan kebiasaan awal
    const batch = writeBatch(db);
    STARTER_HABITS.forEach((h, i) => {
      batch.set(doc(collection(db, 'users', cred.user.uid, 'habits')), { ...h, logs: {}, createdAt: Date.now() + i });
    });
    await batch.commit();
  }, []);

  const login = useCallback((email, password) => signInWithEmailAndPassword(auth, email.trim(), password), []);

  const logout = useCallback(() => signOut(auth), []);

  const resetPassword = useCallback((email) => sendPasswordResetEmail(auth, email.trim()), []);

  // Ubah nama, avatar, dan bio
  const updateProfileData = useCallback(
    async ({ name, avatar, bio }) => {
      if (!auth.currentUser) return;
      await updateDoc(doc(db, 'users', auth.currentUser.uid), { name: name.trim(), avatar, bio: bio.trim() });
      if (name.trim() !== auth.currentUser.displayName) {
        await updateProfile(auth.currentUser, { displayName: name.trim() });
      }
    },
    []
  );

  // Ganti password: Firebase mewajibkan login ulang (re-authenticate) dengan password lama
  const changePassword = useCallback(async (currentPassword, newPassword) => {
    const u = auth.currentUser;
    const credential = EmailAuthProvider.credential(u.email, currentPassword);
    await reauthenticateWithCredential(u, credential);
    await updatePassword(u, newPassword);
  }, []);

  const value = useMemo(
    () => ({ user, profile, initializing, register, login, logout, resetPassword, updateProfileData, changePassword }),
    [user, profile, initializing, register, login, logout, resetPassword, updateProfileData, changePassword]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
