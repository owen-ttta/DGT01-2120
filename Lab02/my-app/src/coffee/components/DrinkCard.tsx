import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Drink } from '../data';
import { COLORS, FONT, HIT_TARGET, SPACE } from '../theme';
import AppButton from './AppButton';

type Props = {
  drink: Drink;
  onPress: () => void;
  onAddToCart: () => void;
};

export default function DrinkCard({ drink, onPress, onAddToCart }: Props) {
  return (
    <View style={styles.card}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${drink.name}, ${drink.price} baht, view details`}
        onPress={onPress}
        style={({ pressed }) => [styles.main, pressed && styles.pressed]}>
        <Image source={{ uri: drink.image }} style={styles.image} resizeMode="cover" />
        <View style={styles.text}>
          <Text style={styles.name}>{drink.name}</Text>
          <Text style={styles.tagline}>{drink.tagline}</Text>
        </View>
      </Pressable>
      <View style={styles.footer}>
        <Text style={styles.price}>{drink.price} THB</Text>
        <AppButton title="Add to Cart" onPress={onAddToCart} compact />
      </View>
    </View>
  );
}

const IMAGE_SIZE = 96;

const styles = StyleSheet.create({
  card: {
    padding: SPACE.sm,
    marginBottom: SPACE.md,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  main: {
    flexDirection: 'row',
  },
  pressed: {
    opacity: 0.85,
  },
  image: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    borderRadius: 8,
  },
  text: {
    flex: 1,
    marginLeft: SPACE.md,
    gap: SPACE.xs,
  },
  name: {
    fontSize: FONT.body,
    fontWeight: '700',
    color: COLORS.text,
  },
  tagline: {
    fontSize: FONT.caption,
    color: COLORS.textMuted,
  },
  // sits under the text column, overlapping the bottom of the image row
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginLeft: IMAGE_SIZE + SPACE.md,
    marginTop: -HIT_TARGET,
  },
  price: {
    fontSize: FONT.body,
    fontWeight: '700',
    color: COLORS.text,
  },
});
