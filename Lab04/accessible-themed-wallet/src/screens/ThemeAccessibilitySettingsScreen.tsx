import Slider from '@react-native-community/slider';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme, type ThemePreference } from '../theme/ThemeContext';
import { type } from '../theme/tokens';

const OPTIONS: { value: ThemePreference; label: string }[] = [
  { value: 'light', label: 'สว่าง' },
  { value: 'dark', label: 'มืด' },
  { value: 'system', label: 'ตามระบบ' },
];
const MIN = 14;
const MAX = 28;

export default function ThemeAccessibilitySettingsScreen({ onBack }: { onBack: () => void }) {
  const { colors, preference, setPreference, scheme, systemScheme } = useTheme();
  const [size, setSize] = useState(18);
  const card = [styles.card, { backgroundColor: colors.card }];

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable accessibilityRole="button" onPress={onBack} style={styles.back}>
          <Text style={[type.body, { color: colors.primaryButton }]}>กลับหน้าหลัก</Text>
        </Pressable>
        <Text accessibilityRole="header" style={[type.heading, { color: colors.textPrimary }]}>การแสดงผล</Text>

        <View style={card}>
          <Text accessibilityRole="header" style={[type.subhead, { color: colors.textPrimary }]}>ธีมสี</Text>
          <Text style={[type.body, { color: colors.textSecondary }]}>
            ระบบปฏิบัติการ: {systemScheme === 'dark' ? 'โหมดมืด' : 'โหมดสว่าง'}
          </Text>
          <Text style={[type.body, { color: colors.textSecondary }]}>
            แอปกำลังใช้: {scheme === 'dark' ? 'โหมดมืด' : 'โหมดสว่าง'}
          </Text>
          <View accessibilityRole="radiogroup" style={styles.options}>
            {OPTIONS.map((option) => {
              const selected = preference === option.value;
              return (
                <Pressable
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selected }}
                  key={option.value}
                  onPress={() => setPreference(option.value)}
                  style={[styles.option, { borderColor: colors.border, backgroundColor: selected ? colors.primaryButton : colors.card }]}>
                  <Text style={[type.body, { color: selected ? colors.onPrimaryButton : colors.textPrimary }]}>{option.label}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={card}>
          <Text accessibilityRole="header" style={[type.subhead, { color: colors.textPrimary }]}>ขนาดตัวอักษรตัวอย่าง</Text>
          <Slider
            accessibilityLabel="ขนาดตัวอักษรตัวอย่าง"
            accessibilityValue={{ min: MIN, max: MAX, now: size }}
            maximumTrackTintColor={colors.border}
            maximumValue={MAX}
            minimumTrackTintColor={colors.primaryButton}
            minimumValue={MIN}
            onValueChange={setSize}
            step={1}
            style={styles.slider}
            thumbTintColor={colors.primaryButton}
            value={size}
          />
          <Text style={[type.caption, { color: colors.textSecondary }]}>{size} pt</Text>
          <Text style={{ fontFamily: type.body.fontFamily, fontSize: size, lineHeight: size * 1.7, color: colors.textPrimary }}>
            ยอดเงินคงเหลือ ฿24,500.00
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { padding: 16, gap: 14 },
  back: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
  card: { borderRadius: 18, padding: 16, gap: 8 },
  options: { flexDirection: 'row', gap: 8, marginTop: 4 },
  option: { flex: 1, minHeight: 48, borderWidth: 1, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  slider: { width: '100%', height: 48 },
});
