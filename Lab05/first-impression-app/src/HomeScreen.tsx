import Ionicons from '@expo/vector-icons/Ionicons';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PLANTS = [
  { id: 'monstera', name: 'มอนสเตอร่า', place: 'มุมห้องนั่งเล่น' },
  { id: 'basil', name: 'กะเพรา', place: 'ระเบียงครัว' },
  { id: 'fern', name: 'เฟิร์นบอสตัน', place: 'หน้าห้องน้ำ' },
];

export default function HomeScreen({ onReset }: { onReset: () => void }) {
  const [watered, setWatered] = useState<string[]>([]);
  const left = PLANTS.length - watered.length;

  const toggle = (id: string) =>
    setWatered((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <Text accessibilityRole="header" style={styles.title}>วันนี้ต้องรดน้ำ</Text>
      <Text style={styles.summary}>{left > 0 ? `เหลืออีก ${left} ต้น` : 'รดครบทุกต้นแล้ว'}</Text>
      <View style={styles.list}>
        {PLANTS.map((plant) => {
          const done = watered.includes(plant.id);
          return (
            <Pressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked: done }}
              key={plant.id}
              onPress={() => toggle(plant.id)}
              style={styles.row}>
              <Ionicons name={done ? 'checkmark-circle' : 'water-outline'} size={30} color={done ? '#1D5C3F' : '#1B6A8C'} />
              <View>
                <Text style={styles.name}>{plant.name}</Text>
                <Text style={styles.place}>{plant.place}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>
      <Pressable accessibilityRole="button" onPress={onReset} style={styles.reset}>
        <Text style={styles.resetText}>Reset Onboarding</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F4F1DE', paddingHorizontal: 20, paddingVertical: 16 },
  title: { fontSize: 30, lineHeight: 48, fontWeight: '700', color: '#17301F' },
  summary: { fontSize: 17, lineHeight: 28, color: '#3C5244' },
  list: { flex: 1, gap: 12, marginTop: 20 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 72, borderRadius: 18, paddingHorizontal: 18, backgroundColor: '#FFFFFF' },
  name: { fontSize: 17, lineHeight: 28, fontWeight: '700', color: '#17301F' },
  place: { fontSize: 14, lineHeight: 23, color: '#3C5244' },
  reset: { minHeight: 50, borderRadius: 14, borderWidth: 1.5, borderColor: '#1D5C3F', alignItems: 'center', justifyContent: 'center' },
  resetText: { fontSize: 16, fontWeight: '700', color: '#1D5C3F' },
});
