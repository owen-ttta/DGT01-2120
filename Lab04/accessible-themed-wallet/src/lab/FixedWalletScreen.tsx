// โค้ดข้อ 1.1 ที่แก้แล้ว
import Ionicons from '@expo/vector-icons/Ionicons';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { Pressable, Text, useColorScheme, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { palettes } from '../theme/tokens';

type Props = { isSubmitting: boolean; onClose: () => void; onTransfer: () => void };

export default function FixedWalletScreen({ isSubmitting, onClose, onTransfer }: Props) {
  const [loaded, error] = useFonts({
    'PlexThai-SemiBold': require('../../assets/fonts/IBMPlexSansThai-SemiBold.ttf'),
  });
  const colors = palettes[useColorScheme() === 'dark' ? 'dark' : 'light'];

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, padding: 20, backgroundColor: colors.background }}>
        <Pressable accessibilityLabel="ปิด" accessibilityRole="button" onPress={onClose} style={{ width: 48, height: 48, justifyContent: 'center' }}>
          <Ionicons color={colors.textPrimary} name="close" size={24} />
        </Pressable>
        <Text accessibilityRole="header" style={{ fontFamily: 'PlexThai-SemiBold', fontSize: 24, lineHeight: 38, color: colors.textPrimary }}>My Wallet</Text>
        <View accessible accessibilityLabel="Balance 2,450 dollars" style={{ backgroundColor: colors.card, padding: 16, marginVertical: 12 }}>
          <Text style={{ color: colors.textSecondary }}>Balance</Text>
          <Text style={{ color: colors.textPrimary }}>$2,450</Text>
        </View>
        <Pressable accessibilityRole="button" onPress={() => {}} style={{ minHeight: 48, justifyContent: 'center' }}>
          <Text style={{ color: colors.textPrimary }}>Settings</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: isSubmitting, busy: isSubmitting }}
          disabled={isSubmitting}
          onPress={onTransfer}
          style={{ backgroundColor: isSubmitting ? colors.disabledButton : colors.primaryButton, padding: 14, marginTop: 16 }}>
          <Text style={{ color: isSubmitting ? colors.onDisabledButton : colors.onPrimaryButton }}>
            {isSubmitting ? 'Submitting…' : 'Submit Transfer'}
          </Text>
        </Pressable>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
