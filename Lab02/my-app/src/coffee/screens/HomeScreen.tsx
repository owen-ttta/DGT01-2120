import type { StackScreenProps } from '@react-navigation/stack';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryChip from '../components/CategoryChip';
import DrinkCard from '../components/DrinkCard';
import HeaderBar from '../components/HeaderBar';
import SearchBar from '../components/SearchBar';
import { CATEGORIES, DRINKS, type Category } from '../data';
import type { HomeStackParamList } from '../navigation/types';
import { COLORS, FONT, SPACE } from '../theme';

type Props = StackScreenProps<HomeStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category>('All');
  const [cartCount, setCartCount] = useState(0);

  const keyword = query.trim().toLowerCase();
  const drinks = DRINKS.filter(
    (d) =>
      (category === 'All' || d.category === category) &&
      (keyword === '' || d.name.toLowerCase().includes(keyword) || d.category.toLowerCase().includes(keyword)),
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* flex: 2 — Header + Search */}
      <View style={styles.top}>
        <HeaderBar name="Suranaree" cartCount={cartCount} />
        <SearchBar value={query} onChangeText={setQuery} />
      </View>

      {/* flex: 1 — Categories */}
      <View style={styles.categories}>
        {CATEGORIES.map((c) => (
          <CategoryChip key={c} label={c} selected={c === category} onPress={() => setCategory(c)} />
        ))}
      </View>

      {/* flex: 7 — Main content */}
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Recommended for you</Text>
        <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
          {drinks.map((drink) => (
            <DrinkCard
              key={drink.id}
              drink={drink}
              onPress={() => navigation.navigate('Details', { drinkId: drink.id })}
              onAddToCart={() => setCartCount((n) => n + 1)}
            />
          ))}
          {drinks.length === 0 && (
            <Text style={styles.empty}>No drinks match “{query}”. Try “latte” or “matcha”.</Text>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: COLORS.background,
  },
  top: {
    flex: 2,
    paddingHorizontal: SPACE.md,
    justifyContent: 'space-evenly',
  },
  categories: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    alignContent: 'center',
    gap: SPACE.sm,
    paddingHorizontal: SPACE.md,
  },
  content: {
    flex: 7,
    paddingHorizontal: SPACE.md,
  },
  sectionTitle: {
    fontSize: FONT.heading,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACE.md,
  },
  list: {
    paddingBottom: SPACE.lg,
  },
  empty: {
    fontSize: FONT.body,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: SPACE.lg,
  },
});
