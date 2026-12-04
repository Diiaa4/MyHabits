// Helper tanggal & waktu. Semua memakai jam perangkat (new Date()) sehingga selalu realtime.

const pad = (n) => String(n).padStart(2, '0');

// Kunci tanggal lokal "YYYY-MM-DD" (dipakai sebagai kunci log harian)
export const dateKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

// Mengembalikan n hari terakhir (urut dari yang terlama sampai hari ini)
export const lastNDays = (n) =>
  Array.from({ length: n }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (n - 1 - i));
    return d;
  });

const DAY_SHORT = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const DAY_FULL = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const MONTHS = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

export const shortDay = (d) => DAY_SHORT[d.getDay()];

// "Jumat, 4 Desember 2026"
export const formatDate = (d) => `${DAY_FULL[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;

// "03:34" atau "03:34:12"
export const formatTime = (d, withSeconds = false) =>
  `${pad(d.getHours())}:${pad(d.getMinutes())}${withSeconds ? `:${pad(d.getSeconds())}` : ''}`;

// "Hari ini, 03:34" / "Kemarin, 21:10" / "2 Desember 2026, 07:15"
export const formatLastUpdated = (iso) => {
  if (!iso) return 'Belum pernah';
  const d = new Date(iso);
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  if (dateKey(d) === dateKey()) return `Hari ini, ${formatTime(d)}`;
  if (dateKey(d) === dateKey(yesterday)) return `Kemarin, ${formatTime(d)}`;
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}, ${formatTime(d)}`;
};

export const getGreeting = (d = new Date()) => {
  const h = d.getHours();
  if (h < 4) return 'Selamat malam';
  if (h < 11) return 'Selamat pagi';
  if (h < 15) return 'Selamat siang';
  if (h < 18) return 'Selamat sore';
  return 'Selamat malam';
};
