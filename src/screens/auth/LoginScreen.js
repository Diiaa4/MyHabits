import React, { useMemo, useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FormInput from '../../components/FormInput';
import CustomButton from '../../components/CustomButton';
import useAuth from '../../hooks/useAuth';
import useTheme from '../../hooks/useTheme';
import { isFirebaseConfigured } from '../../config/firebase';
import { getFirebaseErrorMessage } from '../../utils/firebaseErrors';

const EMAIL_RE = /^\S+@\S+\.\S+$/;

export default function LoginScreen({ navigation }) {
  const { login, resetPassword } = useAuth();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const passwordRef = useRef(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!EMAIL_RE.test(email.trim())) e.email = 'Format email tidak valid.';
    if (password.length < 6) e.password = 'Password minimal 6 karakter.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    setLoading(true);
    setMessage({ type: '', text: '' });
    try {
      await login(email, password); // jika berhasil, navigator otomatis pindah ke Beranda
    } catch (err) {
      setMessage({ type: 'error', text: getFirebaseErrorMessage(err) });
      setLoading(false);
    }
  };

  const handleForgot = async () => {
    if (!EMAIL_RE.test(email.trim())) {
      setErrors({ email: 'Isi email terlebih dulu untuk reset password.' });
      return;
    }
    try {
      await resetPassword(email);
      setMessage({ type: 'success', text: 'Link reset password sudah dikirim ke email kamu.' });
    } catch (err) {
      setMessage({ type: 'error', text: getFirebaseErrorMessage(err) });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.logo}>🌱</Text>
          <Text style={styles.title}>MyHabit</Text>
          <Text style={styles.subtitle}>Masuk untuk melanjutkan kebiasaan baikmu</Text>

          {!isFirebaseConfigured ? (
            <Text style={[styles.banner, { backgroundColor: '#FDF1E4', color: '#9A5B13' }]}>
              Firebase belum dikonfigurasi. Isi file src/config/firebase.js terlebih dulu.
            </Text>
          ) : null}
          {message.text ? (
            <Text
              style={[
                styles.banner,
                message.type === 'error'
                  ? { backgroundColor: colors.danger + '22', color: colors.danger }
                  : { backgroundColor: colors.primaryLight, color: colors.primary },
              ]}
            >
              {message.text}
            </Text>
          ) : null}

          <FormInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="nama@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="next"
            onSubmitEditing={() => passwordRef.current?.focus()}
            error={errors.email}
          />
          <FormInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Minimal 6 karakter"
            secure
            inputRef={passwordRef}
            returnKeyType="done"
            onSubmitEditing={handleLogin}
            error={errors.password}
          />

          <Pressable onPress={handleForgot} style={{ alignSelf: 'flex-end', marginBottom: 16 }}>
            <Text style={styles.link}>Lupa password?</Text>
          </Pressable>

          <CustomButton title="Masuk" onPress={handleLogin} loading={loading} />

          <View style={styles.footer}>
            <Text style={{ color: colors.muted }}>Belum punya akun? </Text>
            <Pressable onPress={() => navigation.navigate('Register')}>
              <Text style={styles.link}>Daftar</Text>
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
    content: { padding: 24, paddingTop: 48, flexGrow: 1 },
    logo: { fontSize: 56, textAlign: 'center' },
    title: { fontSize: 32, fontWeight: '800', color: c.text, textAlign: 'center' },
    subtitle: { fontSize: 15, color: c.muted, textAlign: 'center', marginBottom: 28, marginTop: 4 },
    banner: { padding: 12, borderRadius: 12, marginBottom: 16, fontSize: 14 },
    link: { color: c.primary, fontWeight: '700' },
    footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  });
