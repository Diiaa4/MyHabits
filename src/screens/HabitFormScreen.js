import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import CategoryChip from '../components/CategoryChip';
import CustomButton from '../components/CustomButton';
import FormInput from '../components/FormInput';
import useHabits from '../hooks/useHabits';
import useTheme from '../hooks/useTheme';
import { CATEGORIES, CATEGORY_COLORS, ICONS } from '../theme/colors';
import { getFirebaseErrorMessage } from '../utils/firebaseErrors';

// Satu halaman untuk TAMBAH dan UBAH kebiasaan.
// Jika route.params.habitId ada → mode ubah (form diisi data lama).
export default function HabitFormScreen({ navigation, route }) {
  const habitId = route.params?.habitId;
  const { habits, addHabit, updateHabit } = useHabits();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const existing = habitId ? habits.find((h) => h.id === habitId) : null;
  const isEdit = Boolean(existing);
  const inputRef = useRef(null);

  const [title, setTitle] = useState(existing?.title || '');
  const [category, setCategory] = useState(existing?.category || CATEGORIES[0]);
  const [icon, setIcon] = useState(existing?.icon || ICONS[0]);
  const [target, setTarget] = useState(existing?.target || 1);
  const [unit, setUnit] = useState(existing?.unit || 'kali');
  const [error, setError] = useState('');

  useLayoutEffect(() => {
    navigation.setOptions({ title: isEdit ? 'Ubah Kebiasaan' : 'Tambah Kebiasaan' });
  }, [navigation, isEdit]);

  // Fokus otomatis ke input judul saat menambah kebiasaan baru
  useEffect(() => {
    if (isEdit) return undefined;
    const t = setTimeout(() => inputRef.current?.focus(), 300);
    return () => clearTimeout(t);
  }, [isEdit]);

  const handleSave = () => {
    if (title.trim().length < 3) {
      setError('Nama kebiasaan minimal 3 huruf.');
      return;
    }
    const data = { title: title.trim(), category, icon, target, unit: unit.trim() || 'kali' };
    const request = isEdit ? updateHabit(habitId, data) : addHabit(data);
    request.catch((err) => Alert.alert('Gagal menyimpan', getFirebaseErrorMessage(err)));
    navigation.goBack(); // tampilan langsung diperbarui berkat sinkronisasi lokal Firestore
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
        <FormInput
          label="Nama kebiasaan"
          inputRef={inputRef}
          value={title}
          onChangeText={(t) => {
            setTitle(t);
            if (error) setError('');
          }}
          placeholder="mis. Jalan kaki 20 menit"
          error={error}
        />

        <Text style={styles.label}>Kategori</Text>
        <View style={styles.wrap}>
          {CATEGORIES.map((c) => (
            <CategoryChip key={c} label={c} selected={category === c} color={CATEGORY_COLORS[c]} onPress={() => setCategory(c)} />
          ))}
        </View>

        <Text style={styles.label}>Ikon</Text>
        <View style={styles.wrap}>
          {ICONS.map((i) => (
            <Pressable key={i} onPress={() => setIcon(i)} style={[styles.iconItem, icon === i && styles.iconActive]}>
              <Text style={{ fontSize: 24 }}>{i}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>Target per hari</Text>
        <View style={styles.targetRow}>
          <Pressable style={styles.stepBtn} onPress={() => setTarget((t) => Math.max(1, t - 1))}>
            <Text style={styles.stepText}>−</Text>
          </Pressable>
          <Text style={styles.targetValue}>{target}</Text>
          <Pressable style={styles.stepBtn} onPress={() => setTarget((t) => Math.min(20, t + 1))}>
            <Text style={styles.stepText}>+</Text>
          </Pressable>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <FormInput value={unit} onChangeText={setUnit} placeholder="satuan" />
          </View>
        </View>

        <View style={styles.preview}>
          <Text style={{ fontSize: 28 }}>{icon}</Text>
          <Text style={styles.previewText}>
            {title || 'Kebiasaan baru'} — {target} {unit || 'kali'}/hari
          </Text>
        </View>

        <CustomButton title={isEdit ? 'Simpan Perubahan' : 'Simpan Kebiasaan'} onPress={handleSave} />
        <CustomButton title="Batal" variant="outline" onPress={() => navigation.goBack()} style={{ marginTop: 10 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const createStyles = (c) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: c.bg },
    label: { fontSize: 14, fontWeight: '700', color: c.text, marginTop: 6, marginBottom: 8 },
    wrap: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 8 },
    iconItem: {
      width: 48,
      height: 48,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: c.card,
      borderWidth: 1.5,
      borderColor: c.border,
      marginRight: 8,
      marginBottom: 8,
    },
    iconActive: { borderColor: c.primary, backgroundColor: c.primaryLight },
    targetRow: { flexDirection: 'row', alignItems: 'flex-start' },
    stepBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: c.primaryLight, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
    stepText: { fontSize: 22, fontWeight: '800', color: c.primary },
    targetValue: { fontSize: 22, fontWeight: '800', width: 48, textAlign: 'center', color: c.text, marginTop: 10 },
    preview: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: c.primaryLight, padding: 14, borderRadius: 14, marginVertical: 16 },
    previewText: { flex: 1, fontSize: 15, color: c.text, fontWeight: '600' },
  });
