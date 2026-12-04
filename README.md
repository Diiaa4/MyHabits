# MyHabit 🌱 — Pelacak Kebiasaan Baik (React Native + Expo + Firebase)

Versi 2.0 dari HabitKu, dengan fitur baru:

- **Login & Register** (Firebase Authentication). Aplikasi hanya bisa dipakai setelah masuk, dan pengguna tetap login walau aplikasi ditutup.
- **Sinkronisasi data online** (Cloud Firestore). Data tersimpan di server dan langsung sama di semua HP yang login dengan akun yang sama.
- **Pengingat harian** pada jam pilihan (expo-notifications), plus tombol notifikasi uji.
- **Mode gelap**: Terang / Gelap / Ikuti sistem.
- **Ubah (edit) kebiasaan.**
- **Pengaturan & Profil**: ubah profil (nama, avatar, bio), ganti password, tema, pengingat, tentang aplikasi, keluar.
- **Lupa password** (link reset dikirim ke email).

---

## 1. Siapkan Firebase (sekali saja)

1. Buka https://console.firebase.google.com → **Add project** → beri nama (mis. `myhabit-app`). Google Analytics boleh dimatikan.
2. **Authentication** → Get started → tab **Sign-in method** → aktifkan **Email/Password**.
3. **Firestore Database** → Create database → pilih lokasi (mis. `asia-southeast2 (Jakarta)`) → mulai di **production mode**.
4. Di Firestore, buka tab **Rules**, ganti isinya dengan isi file `firestore.rules`, lalu **Publish**.
5. **Project settings** (ikon gerigi) → bagian **Your apps** → klik ikon **Web `</>`** → daftarkan app (mis. `MyHabit`).
   Salin objek `firebaseConfig` yang muncul.
6. Tempel nilai-nilainya ke `src/config/firebase.js` (ganti `GANTI_DENGAN_API_KEY`, `nama-proyek`, dan seterusnya).

## 2. Buat Proyek & Pasang Library

```bash
npx create-expo-app@latest MyHabit --template blank
cd MyHabit
npx expo install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs react-native-screens react-native-safe-area-context @react-native-async-storage/async-storage firebase expo-notifications
```

Salin `App.js`, `metro.config.js`, `firestore.rules`, dan folder `src/` dari arsip ini ke folder proyek.

Ubah beberapa nilai di `app.json`:

```json
{
  "expo": {
    "name": "MyHabit",
    "slug": "myhabit",
    "userInterfaceStyle": "automatic"
  }
}
```

`"userInterfaceStyle": "automatic"` **wajib** agar pilihan tema "Sistem" bisa membaca mode gelap HP.

## 3. Jalankan

```bash
npx expo start -c
```

Pindai QR code dengan **Expo Go**. Buat akun di halaman **Daftar**: tiga kebiasaan awal otomatis ditambahkan.

> **Catatan notifikasi:** pengingat memakai notifikasi lokal, yang tetap berjalan di Expo Go.
> Saat pertama kali mengaktifkan pengingat, izinkan notifikasi. Pakai tombol **Kirim notifikasi uji** untuk mengecek.
> Notifikasi tidak tersedia di versi web.

## Struktur Data di Firestore

```
users/{uid}                    → { name, email, avatar, bio, createdAt }
users/{uid}/habits/{habitId}   → { title, category, icon, target, unit,
                                   logs: { "2026-12-04": 3, ... }, lastUpdated, createdAt }
```

Pengaturan tema dan pengingat disimpan per perangkat (AsyncStorage), karena notifikasinya lokal di HP tersebut.

## Struktur Folder

```
App.js                     → ThemeProvider → AuthProvider → HabitProvider → Navigasi
metro.config.js            → konfigurasi agar Firebase berjalan di Expo
firestore.rules            → aturan keamanan database
src/
├── config/firebase.js     → inisialisasi Firebase (ISI KONFIGURASI DI SINI)
├── context/               → ThemeContext, AuthContext, HabitContext (state global)
├── hooks/                 → useTheme, useAuth, useHabits, useHabitStats, useNow, useReminder
├── components/            → 12 komponen: Header, LiveClock, HabitCard, ProgressBar, CustomButton,
│                            CategoryChip, StatCard, EmptyState, FormInput, SettingsItem (+SettingsGroup),
│                            TimePicker, SegmentedControl
├── screens/
│   ├── auth/LoginScreen.js, auth/RegisterScreen.js
│   ├── HomeScreen.js, StatsScreen.js, SettingsScreen.js        (tab)
│   └── HabitFormScreen.js, DetailScreen.js, EditProfileScreen.js,
│       ChangePasswordScreen.js, AboutScreen.js                  (stack)
├── navigation/AppNavigator.js → Auth Stack (belum login) / App Stack + Bottom Tab (sudah login)
├── theme/colors.js        → palet terang & gelap
└── utils/                 → date, notifications, firebaseErrors
```

## Pemenuhan Ketentuan Tugas

| Ketentuan | Implementasi |
|---|---|
| a. Minimal 4 komponen | 12 komponen buatan sendiri + 10 halaman. |
| b. State & props | State: `useState` di context (user, profil, kebiasaan, tema) dan di setiap form. Props: `HomeScreen` → `HabitCard` (`habit`, `today`, `onIncrement`) → `ProgressBar` (`progress`, `color`); `SettingsScreen` → `TimePicker` (`hour`, `minute`, `onChange`), `SegmentedControl` (`options`, `value`, `onChange`); `LiveClock` menerima `name`. Antarhalaman lewat `route.params` (`habitId` ke Detail dan ke form Ubah). |
| c. Navigasi | Auth Stack (Login ↔ Register), App Stack (Tambah/Ubah, Detail, Ubah Profil, Ganti Password, Tentang), dan Bottom Tab (Beranda, Statistik, Pengaturan). |
| d. Hooks | `useState`, `useEffect`, `useRef`, `useMemo`, `useCallback`, `useContext`, `useLayoutEffect`, `useColorScheme`, serta 6 custom hook. |
| e. Tema positif | Membangun kebiasaan baik (kesehatan, belajar, ibadah, sosial, lingkungan). |

## Masalah yang Sering Muncul

| Masalah | Solusi |
|---|---|
| Banner "Firebase belum dikonfigurasi" | Isi `src/config/firebase.js` dengan konfigurasi dari Firebase Console. |
| `Component auth has not been registered yet` | Pastikan `metro.config.js` ikut disalin, lalu jalankan `npx expo start -c`. |
| "Akses ke database ditolak" | Rules Firestore belum dipublikasikan; salin isi `firestore.rules`. |
| Login gagal "Email atau password salah" | Periksa email/password, atau pastikan Email/Password sudah diaktifkan di Authentication. |
| Notifikasi tidak muncul | Izinkan notifikasi untuk Expo Go di pengaturan HP; matikan mode hemat baterai untuk Expo Go. |
| Tema "Sistem" tidak ikut mode gelap HP | Tambahkan `"userInterfaceStyle": "automatic"` di `app.json`, lalu restart Expo. |
