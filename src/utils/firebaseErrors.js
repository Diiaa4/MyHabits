// Menerjemahkan kode error Firebase menjadi pesan berbahasa Indonesia
const MESSAGES = {
  'auth/invalid-email': 'Format email tidak valid.',
  'auth/missing-password': 'Password wajib diisi.',
  'auth/user-not-found': 'Akun dengan email ini tidak ditemukan.',
  'auth/wrong-password': 'Password salah.',
  'auth/invalid-credential': 'Email atau password salah.',
  'auth/invalid-login-credentials': 'Email atau password salah.',
  'auth/email-already-in-use': 'Email sudah terdaftar. Silakan masuk.',
  'auth/weak-password': 'Password terlalu lemah (minimal 6 karakter).',
  'auth/too-many-requests': 'Terlalu banyak percobaan. Coba lagi beberapa saat lagi.',
  'auth/network-request-failed': 'Tidak ada koneksi internet.',
  'auth/requires-recent-login': 'Demi keamanan, silakan keluar lalu masuk lagi.',
  'auth/api-key-not-valid.-please-pass-a-valid-api-key.': 'Konfigurasi Firebase belum benar (API key tidak valid).',
  'permission-denied': 'Akses ke database ditolak. Periksa Firestore Rules.',
  unavailable: 'Server tidak dapat dihubungi. Periksa koneksi internet.',
};

export function getFirebaseErrorMessage(err) {
  return MESSAGES[err?.code] || err?.message || 'Terjadi kesalahan. Coba lagi.';
}
