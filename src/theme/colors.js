// Palet warna mode terang & gelap. Komponen mengambil palet aktif lewat hook useTheme().
export const LIGHT = {
  primary: '#2E7D5B',
  primaryLight: '#E6F4EC',
  onPrimary: '#FFFFFF',
  accent: '#F4A261',
  danger: '#E5484D',
  bg: '#F7F8F6',
  card: '#FFFFFF',
  text: '#1F2A24',
  muted: '#6B7A72',
  border: '#E3E8E4',
  inputBg: '#FFFFFF',
};

export const DARK = {
  primary: '#4CC38A',
  primaryLight: '#173A2B',
  onPrimary: '#0E1512',
  accent: '#F4A261',
  danger: '#FF6369',
  bg: '#0F1412',
  card: '#1A211E',
  text: '#E8EEEA',
  muted: '#93A39A',
  border: '#2A3530',
  inputBg: '#141A17',
};

export const CATEGORY_COLORS = {
  Kesehatan: '#3A86FF',
  Belajar: '#8338EC',
  Ibadah: '#2E9E6B',
  Sosial: '#F4A261',
  Lingkungan: '#43AA8B',
};

export const CATEGORIES = Object.keys(CATEGORY_COLORS);

export const ICONS = ['💧', '📚', '🤲', '♻️', '🏃', '🥗', '😴', '🧘', '✍️', '🌱', '💰', '📵'];

export const AVATARS = ['🙂', '😎', '🧑‍💻', '👩‍🎓', '👨‍🎓', '🦊', '🐼', '🐱', '🌻', '🚀', '⭐', '🌙'];
