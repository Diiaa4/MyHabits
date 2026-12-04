import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import useTheme from '../hooks/useTheme';

const FEATURES = [
  'Login & register dengan akun email',
  'Data tersinkron otomatis ke server (Firebase Cloud Firestore)',
  'Catat progres harian, streak, dan statistik 7 hari',
  'Tambah, ubah, dan hapus kebiasaan',
  'Pengingat harian pada jam pilihanmu',
  'Mode terang, gelap, atau mengikuti sistem',
];

const TIPS = [
  { q: 'Mulai dari yang kecil', a: 'Pilih kebiasaan yang bisa selesai dalam 2 menit. Setelah rutin, baru tingkatkan.' },
  { q: 'Tempelkan pada kebiasaan lama', a: 'Contoh: "Setelah bangun tidur, aku minum segelas air."' },
  { q: 'Jangan bolos dua kali', a: 'Lupa sekali itu wajar. Usahakan tidak absen dua hari berturut-turut.' },
  { q: 'Pakai pengingat', a: 'Aktifkan pengingat harian di Pengaturan pada jam kamu biasanya senggang.' },
];

export default function AboutScreen() {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [openIndex, setOpenIndex] = useState(0); // state untuk accordion tips

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
      <View style={styles.hero}>
        <Text style={{ fontSize: 56 }}>🌱</Text>
        <Text style={styles.appName}>MyHabit</Text>
        <Text style={styles.version}>Versi 2.0.0</Text>
      </View>

      <Text style={styles.p}>
        MyHabit membantu kamu membangun kebiasaan baik setiap hari: menjaga kesehatan, rajin belajar, beribadah, berbagi,
        dan peduli lingkungan. Data tersimpan di cloud sehingga aman dan bisa dibuka dari perangkat mana pun dengan akun yang sama.
      </Text>

      <Text style={styles.section}>Fitur</Text>
      {FEATURES.map((f) => (
        <Text key={f} style={styles.feature}>
          ✓ {f}
        </Text>
      ))}

      <Text style={styles.section}>Tips membangun kebiasaan</Text>
      {TIPS.map((t, i) => {
        const open = openIndex === i;
        return (
          <Pressable key={t.q} onPress={() => setOpenIndex(open ? -1 : i)} style={styles.tip}>
            <View style={styles.tipHead}>
              <Text style={styles.tipQ}>{t.q}</Text>
              <Text style={styles.chev}>{open ? '−' : '+'}</Text>
            </View>
            {open ? <Text style={styles.tipA}>{t.a}</Text> : null}
          </Pressable>
        );
      })}

      <Text style={styles.footer}>
        Dibuat oleh Tibia Ar Robbi{'\n'}Teknik Informatika — Universitas Muhammadiyah Sukabumi{'\n'}Dibangun dengan React Native, Expo & Firebase
      </Text>
    </ScrollView>
  );
}

const createStyles = (c) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: c.bg },
    hero: { alignItems: 'center', marginBottom: 16 },
    appName: { fontSize: 26, fontWeight: '800', color: c.text },
    version: { color: c.muted, marginTop: 2 },
    p: { fontSize: 15, lineHeight: 22, color: c.text },
    section: { fontSize: 17, fontWeight: '700', color: c.text, marginTop: 24, marginBottom: 12 },
    feature: { fontSize: 15, color: c.text, marginBottom: 6 },
    tip: { backgroundColor: c.card, borderRadius: 14, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: c.border },
    tipHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    tipQ: { fontSize: 15, fontWeight: '700', color: c.text, flex: 1 },
    chev: { fontSize: 20, color: c.primary, fontWeight: '800' },
    tipA: { fontSize: 14, color: c.muted, marginTop: 8, lineHeight: 20 },
    footer: { textAlign: 'center', color: c.muted, fontSize: 13, marginTop: 28, lineHeight: 20 },
  });
