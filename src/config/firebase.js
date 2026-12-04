// Konfigurasi Firebase (Authentication + Cloud Firestore)
// GANTI nilai di bawah dengan konfigurasi dari Firebase Console:
// Project settings → General → Your apps → Web app → SDK setup and configuration → Config
import { Platform } from 'react-native';
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyB3MpyhX1DnxAmXaTfH3b0hjAjbQP6Odbw",
  authDomain: "myhabits-d80c0.firebaseapp.com",
  projectId: "myhabits-d80c0",
  storageBucket: "myhabits-d80c0.firebasestorage.app",
  messagingSenderId: "910922247575",
  appId: "1:910922247575:web:00642f5aa699489ab668d2",
  measurementId: "G-KH000QW3RW"
};

// true jika konfigurasi sudah diisi (dipakai untuk menampilkan peringatan di halaman Login)
export const isFirebaseConfigured = !firebaseConfig.apiKey.startsWith('GANTI');

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Auth dengan persistence AsyncStorage → pengguna tetap login walau aplikasi ditutup
let auth;
try {
  auth = Platform.OS === 'web' ? getAuth(app) : initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });
} catch (e) {
  // initializeAuth hanya boleh dipanggil sekali (mis. saat Fast Refresh)
  auth = getAuth(app);
}

const db = getFirestore(app);

export { app, auth, db };
