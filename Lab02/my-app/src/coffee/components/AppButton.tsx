import { Pressable, StyleSheet, Text } from 'react-native';

import { COLORS, FONT, HIT_TARGET, SPACE } from '../theme';

type Variant = 'primary' | 'secondary' | 'danger' | 'neutral' | 'link';

type Props = {
  title: string;
  onPress: () => void;
  variant?: Variant;
  fullWidth?: boolean;
  compact?: boolean;
};

export default function AppButton({
  title,
  onPress,
  variant = 'primary',
  fullWidth = false,
  compact = false,
}: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        fullWidth && styles.fullWidth,
        compact && styles.compact,
        pressed && styles.pressed,
      ]}>
      <Text style={[styles.text, textStyles[variant], compact && styles.compactText]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: HIT_TARGET,
    minWidth: HIT_TARGET,
    paddingHorizontal: SPACE.md,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: COLORS.primary,
  },
  secondary: {
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  danger: {
    backgroundColor: COLORS.danger,
  },
  neutral: {
    backgroundColor: COLORS.neutral,
  },
  link: {
    backgroundColor: 'transparent',
  },
  fullWidth: {
    alignSelf: 'stretch',
  },
  compact: {
    borderRadius: 8,
    paddingHorizontal: SPACE.sm,
  },
  pressed: {
    opacity: 0.7,
  },
  text: {
    fontSize: FONT.body,
    fontWeight: '700',
  },
  compactText: {
    fontSize: FONT.caption,
  },
});

const textStyles = StyleSheet.create({
  primary: { color: COLORS.onPrimary },
  secondary: { color: COLORS.primary },
  danger: { color: COLORS.onPrimary },
  neutral: { color: COLORS.text },
  link: { color: COLORS.primary },
});
