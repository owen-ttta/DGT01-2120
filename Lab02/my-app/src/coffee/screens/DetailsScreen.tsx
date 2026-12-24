import type { StackScreenProps } from '@react-navigation/stack';
import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AppButton from '../components/AppButton';
import { findDrink, relatedDrink } from '../data';
import type { HomeStackParamList } from '../navigation/types';
import { COLORS, FONT, SPACE } from '../theme';

type Props = StackScreenProps<HomeStackParamList, 'Details'>;

export default function DetailsScreen({ navigation, route }: Props) {
  const drink = findDrink(route.params?.drinkId);
  const related = relatedDrink(drink.id);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Image source={{ uri: drink.image }} style={styles.image} resizeMode="cover" />

        <View style={styles.section}>
          <Text style={styles.title}>{drink.name}</Text>
          <Text style={styles.caption}>
            {drink.tagline} · {drink.price} THB
          </Text>
        </View>

        {/* Chunking: one idea per short line instead of one long paragraph */}
        <View style={styles.section}>
          {drink.details.map((line) => (
            <Text key={line} style={styles.body}>
              • {line}
            </Text>
          ))}
        </View>

        <View style={styles.secondaryActions}>
          <AppButton
            title={`View Related Drink (${related.name})`}
            variant="secondary"
            onPress={() => navigation.push('Details', { drinkId: related.id })}
          />
          <View style={styles.linkRow}>
            <AppButton title="Go Back" variant="link" onPress={() => navigation.goBack()} />
            <AppButton title="Back to Menu" variant="link" onPress={() => navigation.popToTop()} />
          </View>
        </View>
      </ScrollView>

      {/* Primary CTA pinned to the thumb zone */}
      <View style={styles.ctaBar}>
        <AppButton
          title={`Order Now · ${drink.price} THB`}
          fullWidth
          onPress={() => Alert.alert('Order placed', `Your ${drink.name} is being prepared ☕`)}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scroll: {
    paddingBottom: SPACE.lg,
  },
  image: {
    width: '100%',
    aspectRatio: 4 / 3,
  },
  section: {
    paddingHorizontal: SPACE.md,
    marginTop: SPACE.lg,
    gap: SPACE.sm,
  },
  title: {
    fontSize: FONT.heading,
    fontWeight: '700',
    color: COLORS.text,
  },
  caption: {
    fontSize: FONT.caption,
    color: COLORS.textMuted,
  },
  body: {
    fontSize: FONT.body,
    lineHeight: 22,
    color: COLORS.text,
  },
  secondaryActions: {
    paddingHorizontal: SPACE.md,
    marginTop: SPACE.lg,
    gap: SPACE.sm,
  },
  linkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ctaBar: {
    paddingHorizontal: SPACE.md,
    paddingTop: SPACE.sm,
    paddingBottom: SPACE.md,
    backgroundColor: COLORS.background,
  },
});
