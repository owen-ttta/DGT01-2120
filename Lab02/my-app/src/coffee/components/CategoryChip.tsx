import { Pressable, StyleSheet, Text } from 'react-native';

import { COLORS, FONT, HIT_TARGET, SPACE } from '../theme';

type Props = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

export default function CategoryChip({ label, selected, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.chip, selected && styles.chipSelected]}>
      <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: HIT_TARGET,
    minWidth: HIT_TARGET,
    paddingHorizontal: SPACE.md,
    borderRadius: HIT_TARGET / 2,
    backgroundColor: COLORS.chip,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipSelected: {
    backgroundColor: COLORS.primary,
  },
  label: {
    fontSize: FONT.caption,
    fontWeight: '600',
    color: COLORS.text,
  },
  labelSelected: {
    color: COLORS.onPrimary,
  },
});
