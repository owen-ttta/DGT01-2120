import { Pressable, StyleSheet, Text } from 'react-native';

export const colors = {
  background: '#FFF7EE',
  surface: '#FFFFFF',
  track: '#F2E2D0',
  ink: '#3A2314',
  muted: '#75573F',
  accent: '#B4440F',
  success: '#17694F',
};

export function ActionButton({ label, onPress, secondary }: { label: string; onPress: () => void; secondary?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, secondary && styles.secondary, pressed && styles.pressed]}>
      <Text style={[styles.text, secondary && styles.secondaryText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { flex: 1, minHeight: 48, borderRadius: 12, paddingHorizontal: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.accent },
  secondary: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: colors.accent },
  pressed: { opacity: 0.7 },
  text: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  secondaryText: { color: colors.accent },
});
