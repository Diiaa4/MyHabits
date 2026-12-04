import React, { useMemo, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import FormInput from '../components/FormInput';
import CustomButton from '../components/CustomButton';
import useAuth from '../hooks/useAuth';
import useTheme from '../hooks/useTheme';
import { AVATARS } from '../theme/colors';
import { getFirebaseErrorMessage } from '../utils/firebaseErrors';

export default function EditProfileScreen({ navigation }) {
  const { user, profile, updateProfileData } = useAuth();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const [name, setName] = useState(profile?.name || user?.displayName || '');
  const [bio, setBio] = useState(profile?.bio || '');
  const [avatar, setAvatar] = useState(profile?.avatar || AVATARS[0]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (name.trim().length < 3) {
      setError('Nama minimal 3 huruf.');
      return;
    }
    setLoading(true);
    try {
      await updateProfileData({ name, bio, avatar });
      navigation.goBack();
    } catch (err) {
      Alert.alert('Gagal menyimpan', getFirebaseErrorMessage(err));
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
        <View style={styles.avatarPreview}>
          <Text style={{ fontSize: 56 }}>{avatar}</Text>
        </View>

        <Text style={styles.label}>Pilih avatar</Text>
        <View style={styles.wrap}>
          {AVATARS.map((a) => (
            <Pressable key={a} onPress={() => setAvatar(a)} style={[styles.avatarItem, avatar === a && styles.avatarActive]}>
              <Text style={{ fontSize: 26 }}>{a}</Text>
            </Pressable>
          ))}
        </View>

        <FormInput
          label="Nama"
          value={name}
          onChangeText={(t) => {
            setName(t);
            if (error) setError('');
          }}
          placeholder="Nama lengkap"
          error={error}
        />
        <FormInput label="Email" value={user?.email || ''} editable={false} />
        <FormInput
          label="Bio / motivasi"
          value={bio}
          onChangeText={setBio}
          placeholder="mis. Pelan-pelan asal konsisten"
          multiline
          maxLength={120}
          style={{ minHeight: 70, textAlignVertical: 'top' }}
        />

        <CustomButton title="Simpan Profil" onPress={handleSave} loading={loading} style={{ marginTop: 8 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const createStyles = (c) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: c.bg },
    avatarPreview: { alignSelf: 'center', width: 100, height: 100, borderRadius: 50, backgroundColor: c.primaryLight, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
    label: { fontSize: 14, fontWeight: '700', color: c.text, marginBottom: 8 },
    wrap: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 12 },
    avatarItem: { width: 50, height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center', backgroundColor: c.card, borderWidth: 1.5, borderColor: c.border, marginRight: 8, marginBottom: 8 },
    avatarActive: { borderColor: c.primary, backgroundColor: c.primaryLight },
  });
