import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PRODUCTS, type Category, type Product } from '../products';
import { useLayoutMode } from '../useLayoutMode';

type Filter = 'All Products' | Category;
const FILTERS: Filter[] = ['All Products', 'Audio', 'Accessories'];
const GAP = 12;

export default function MiniShopScreen({ onSignOut }: { onSignOut: () => void }) {
  const { width, isTablet } = useLayoutMode();
  const [filter, setFilter] = useState<Filter>('All Products');
  const numColumns = isTablet ? 3 : 2;
  const products = filter === 'All Products' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Mini Shop</Text>
        <Text style={styles.width}>{Math.round(width)}px</Text>
        <View style={[styles.badge, isTablet && styles.badgeTablet]}>
          <Text style={styles.badgeText}>{isTablet ? 'TABLET' : 'MOBILE'}</Text>
        </View>
        <Pressable accessibilityLabel="ออกจากระบบ" accessibilityRole="button" hitSlop={8} onPress={onSignOut} style={styles.signOut}>
          <Ionicons name="log-out-outline" size={24} color="#12352D" />
        </Pressable>
      </View>

      <View style={[styles.body, { flexDirection: isTablet ? 'row' : 'column' }]}>
        {isTablet && (
          <View style={styles.sidebar}>
            {FILTERS.map((item) => (
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: filter === item }}
                key={item}
                onPress={() => setFilter(item)}
                style={[styles.menu, filter === item && styles.menuActive]}>
                <Text style={[styles.menuText, filter === item && styles.menuTextActive]}>{item}</Text>
              </Pressable>
            ))}
          </View>
        )}
        <FlatList
          // numColumns เปลี่ยนระหว่างใช้งานไม่ได้ จึงให้ key เปลี่ยนตามเพื่อสร้าง FlatList ใหม่
          key={numColumns}
          contentContainerStyle={styles.list}
          data={products}
          keyExtractor={(item) => item.id}
          numColumns={numColumns}
          renderItem={({ item }) => <ProductCard isTablet={isTablet} numColumns={numColumns} product={item} />}
          style={styles.fill}
        />
      </View>
    </SafeAreaView>
  );
}

function ProductCard({ product, isTablet, numColumns }: { product: Product; isTablet: boolean; numColumns: number }) {
  return (
    // กำหนดความกว้างตามจำนวนคอลัมน์แทน flex: 1 เพื่อให้การ์ดในแถวสุดท้ายที่ไม่เต็มแถวไม่ยืดกว้าง
    <View style={[styles.card, { width: `${100 / numColumns}%` }]}>
      <View style={[styles.image, isTablet && styles.imageTablet, { backgroundColor: product.tint }]}>
        <Ionicons name={product.icon} size={isTablet ? 60 : 44} color="#12352D" />
      </View>
      <Text numberOfLines={2} style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>฿{product.price.toLocaleString('en-US')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F4F7F5' },
  fill: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#D5E0DB' },
  title: { fontSize: 20, fontWeight: '700', color: '#12352D' },
  width: { marginLeft: 'auto', fontSize: 15, color: '#33564D', fontVariant: ['tabular-nums'] },
  badge: { borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, backgroundColor: '#17594A' },
  badgeTablet: { backgroundColor: '#8A3B12' },
  badgeText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  signOut: { minWidth: 32, alignItems: 'center' },
  body: { flex: 1 },
  sidebar: { width: 200, padding: 12, gap: 6, borderRightWidth: 1, borderRightColor: '#D5E0DB' },
  menu: { minHeight: 44, borderRadius: 10, paddingHorizontal: 14, justifyContent: 'center' },
  menuActive: { backgroundColor: '#CFE2DA' },
  menuText: { fontSize: 15, color: '#33564D' },
  menuTextActive: { color: '#12352D', fontWeight: '700' },
  list: { paddingVertical: 16, paddingHorizontal: 16 - GAP / 2, gap: 18 },
  card: { paddingHorizontal: GAP / 2 },
  image: { height: 110, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  imageTablet: { height: 160 },
  name: { fontSize: 15, lineHeight: 24, color: '#12352D', marginTop: 8 },
  price: { fontSize: 15, lineHeight: 24, fontWeight: '700', color: '#17594A' },
});
