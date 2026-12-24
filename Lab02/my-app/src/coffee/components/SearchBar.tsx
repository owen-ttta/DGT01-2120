import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, TextInput, View } from 'react-native';

import { COLORS, FONT, HIT_TARGET, SPACE } from '../theme';

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
};

export default function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search latte, matcha, bakery...',
}: Props) {
  return (
    <View style={styles.container}>
      <MaterialCommunityIcons name="magnify" size={20} color={COLORS.textMuted} />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textMuted}
        returnKeyType="search"
        clearButtonMode="while-editing"
        accessibilityLabel="Search menu"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: HIT_TARGET,
    paddingHorizontal: SPACE.md,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    gap: SPACE.sm,
  },
  input: {
    flex: 1,
    minHeight: HIT_TARGET,
    fontSize: FONT.body,
    color: COLORS.text,
  },
});
