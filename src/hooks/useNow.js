import { useEffect, useState } from 'react';

// Custom Hook: mengembalikan waktu sekarang yang diperbarui tiap `intervalMs` milidetik.
// Dipakai untuk jam realtime. Interval dibersihkan saat komponen dilepas (cleanup).
export default function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return now;
}
