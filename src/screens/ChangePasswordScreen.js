import React, { useMemo, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text } from 'react-native';
import FormInput from '../components/FormInput';
import CustomButton from '../components/CustomButton';
import useAuth from '../hooks/useAuth';
import useTheme from '../hooks/useTheme';
import { getFirebaseErrorMessage } from '../utils/firebaseErrors';

export default function ChangePasswordScreen({ navigation }) {
  const { changePassword } = useAuth();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const [form, setForm] = useState({ current: '', next: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const setField = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const validate = () => {
    const e = {};
    if (!form.current) e.current = 'Masukkan password saat ini.';
    if (form.next.length < 6) e.next = 'Password baru minimal 6 karakter.';
    else if (form.next === form.current) e.next = 'Password baru harus berbeda dari yang lama.';
    if (form.confirm !== form.next) e.confirm = 'Konfirmasi password tidak sama.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      await changePassword(form.current, form.next);
      Alert.alert('Berhasil', 'Password berhasil diganti.');
      navigation.goBack();
    } catch (err) {
      const msg = getFirebaseErrorMessage(err);
      if (['auth/wrong-password', 'auth/invalid-credential', 'auth/invalid-login-credentials'].includes(err?.code)) {
        setErrors({ current: 'Password saat ini salah.' });
      } else {
        Alert.alert('Gagal', msg);
      }
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
        <Text style={styles.info}>Demi keamanan, masukkan password saat ini sebelum membuat password baru.</Text>
        <FormInput label="Password saat ini" value={form.current} onChangeText={setField('current')} secure error={errors.current} />
        <FormInput label="Password baru" value={form.next} onChangeText={setField('next')} secure error={errors.next} />
        <FormInput label="Konfirmasi password baru" value={form.confirm} onChangeText={setField('confirm')} secure error={errors.confirm} />
        <CustomButton title="Ganti Password" onPress={handleSave} loading={loading} style={{ marginTop: 8 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const createStyles = (c) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: c.bg },
    info: { fontSize: 14, color: c.muted, marginBottom: 20, lineHeight: 20 },
  });
