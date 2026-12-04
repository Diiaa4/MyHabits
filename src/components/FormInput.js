import React, { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import useTheme from '../hooks/useTheme';

// Kolom isian dengan label, pesan error, dan tombol lihat/sembunyikan password.
// Props: label, value, onChangeText, placeholder, secure, error, inputRef, editable, ...props TextInput lainnya
export default function FormInput({ label, error, secure = false, inputRef, editable = true, style, ...rest }) {
  const { colors } = useTheme();
  const [hidden, setHidden] = useState(secure);

  return (
    <View style={{ marginBottom: 14 }}>
      {label ? <Text style={{ fontSize: 14, fontWeight: '700', color: colors.text, marginBottom: 6 }}>{label}</Text> : null}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: editable ? colors.inputBg : colors.border,
          borderWidth: 1.5,
          borderColor: error ? colors.danger : colors.border,
          borderRadius: 14,
          paddingHorizontal: 14,
        }}
      >
        <TextInput
          ref={inputRef}
          secureTextEntry={hidden}
          editable={editable}
          placeholderTextColor={colors.muted}
          autoCorrect={false}
          style={[{ flex: 1, paddingVertical: 12, fontSize: 16, color: colors.text }, style]}
          {...rest}
        />
        {secure ? (
          <Pressable onPress={() => setHidden((h) => !h)} hitSlop={10}>
            <Text style={{ color: colors.primary, fontWeight: '700' }}>{hidden ? 'Lihat' : 'Sembunyi'}</Text>
          </Pressable>
        ) : null}
      </View>
      {error ? <Text style={{ color: colors.danger, marginTop: 4, fontSize: 13 }}>{error}</Text> : null}
    </View>
  );
}
