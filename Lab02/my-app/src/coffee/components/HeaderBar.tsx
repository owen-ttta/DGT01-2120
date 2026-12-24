import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { COLORS, FONT, HIT_TARGET } from '../theme';

type Props = {
  name: string;
  cartCount: number;
  onPressCart?: () => void;
};

export default function HeaderBar({ name, cartCount, onPressCart }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.greeting}>Hi, {name}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Cart, ${cartCount} items`}
        onPress={onPressCart}
        style={({ pressed }) => [styles.cart, pressed && styles.pressed]}>
        <MaterialCommunityIcons name="cart-outline" size={24} color={COLORS.primary} />
        {cartCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{cartCount}</Text>
          </View>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    fontSize: FONT.heading,
    fontWeight: '700',
    color: COLORS.text,
  },
  cart: {
    minWidth: HIT_TARGET,
    minHeight: HIT_TARGET,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.6,
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 2,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 4,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: FONT.caption,
    fontWeight: '700',
    color: COLORS.onPrimary,
  },
});
