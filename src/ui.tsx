import { ReactNode } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Pressable, ScrollView, Text, TextInput, TextInputProps, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from './theme';

export function Screen({ title, children }: { title: string; children?: ReactNode }) {
  const { c } = useTheme();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }}>
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 20, gap: 14, width: '100%', maxWidth: 600, alignSelf: 'center' }}>
          <Text accessibilityRole="header" style={{ color: c.text, fontSize: 30, fontWeight: '800' }}>{title}</Text>
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function Button({ label, onPress, busy, disabled }: { label: string; onPress: () => void; busy?: boolean; disabled?: boolean }) {
  const { c } = useTheme();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} disabled={busy || disabled} onPress={onPress}
      style={({ pressed }) => ({ backgroundColor: c.primary, padding: 16, borderRadius: 14, alignItems: 'center', opacity: pressed || disabled ? 0.6 : 1 })}>
      {busy ? <ActivityIndicator color="#fff" /> : <Text style={{ color: '#fff', fontWeight: '700', fontSize: 16 }}>{label}</Text>}
    </Pressable>
  );
}

export function Input({ label, error, ...props }: TextInputProps & { label: string; error?: string }) {
  const { c } = useTheme();
  return (
    <View style={{ gap: 6 }}>
      <Text style={{ color: c.text }}>{label}</Text>
      <TextInput accessibilityLabel={label} autoCapitalize="none" placeholderTextColor={c.muted} {...props}
        style={{ backgroundColor: c.card, color: c.text, padding: 14, borderRadius: 10 }} />
      {error ? <Text style={{ color: c.danger }}>{error}</Text> : null}
    </View>
  );
}

export function Note({ children }: { children: ReactNode }) {
  const { c } = useTheme();
  return <Text style={{ color: c.muted, lineHeight: 22 }}>{children}</Text>;
}
