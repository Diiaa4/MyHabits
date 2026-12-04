import React, { useMemo, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FormInput from '../../components/FormInput';
import CustomButton from '../../components/CustomButton';
import useAuth from '../../hooks/useAuth';
import useTheme from '../../hooks/useTheme';
import { getFirebaseErrorMessage } from '../../utils/firebaseErrors';

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  // Satu state objek untuk seluruh isian form
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const setField = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 3) e.name = 'Nama minimal 3 huruf.';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = 'Format email tidak valid.';
    if (form.password.length < 6) e.password = 'Password minimal 6 karakter.';
    if (form.confirm !== form.password) e.confirm = 'Konfirmasi password tidak sama.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;
    setLoading(true);
    setMessage('');
    try {
      await register(form); // setelah berhasil, pengguna otomatis login
    } catch (err) {
      setMessage(getFirebaseErrorMessage(err));
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Buat Akun</Text>
          <Text style={styles.subtitle}>Data kebiasaanmu akan tersimpan aman di cloud dan bisa dibuka dari HP mana pun.</Text>

          {message ? <Text style={styles.banner}>{message}</Text> : null}

          <FormInput label="Nama lengkap" value={form.name} onChangeText={setField('name')} placeholder="Nama kamu" error={errors.name} />
          <FormInput
            label="Email"
            value={form.email}
            onChangeText={setField('email')}
            placeholder="nama@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.email}
          />
          <FormInput label="Password" value={form.password} onChangeText={setField('password')} placeholder="Minimal 6 karakter" secure error={errors.password} />
          <FormInput label="Konfirmasi password" value={form.confirm} onChangeText={setField('confirm')} placeholder="Ulangi password" secure error={errors.confirm} />

          <CustomButton title="Daftar" onPress={handleRegister} loading={loading} style={{ marginTop: 8 }} />

          <View style={styles.footer}>
            <Text style={{ color: colors.muted }}>Sudah punya akun? </Text>
            <Pressable onPress={() => navigation.goBack()}>
              <Text style={styles.link}>Masuk</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const createStyles = (c) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: c.bg },
    content: { padding: 24, paddingTop: 32, flexGrow: 1 },
    title: { fontSize: 30, fontWeight: '800', color: c.text },
    subtitle: { fontSize: 15, color: c.muted, marginBottom: 24, marginTop: 4, lineHeight: 21 },
    banner: { padding: 12, borderRadius: 12, marginBottom: 16, backgroundColor: c.danger + '22', color: c.danger },
    link: { color: c.primary, fontWeight: '700' },
    footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  });
