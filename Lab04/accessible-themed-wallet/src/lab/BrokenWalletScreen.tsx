// โค้ดต้นฉบับจากใบงาน Lab 4 ข้อ 1.1 (มีบั๊กโดยตั้งใจ ใช้สำหรับจับภาพอาการเท่านั้น)
// ต่างจากใบงานจุดเดียว: ไม่มีไฟล์ Inter-Black.otf ในเครื่อง จึงใช้ IBMPlexSansThai-SemiBold.ttf แทน
import React from 'react';
import { Appearance, View, Text, Pressable, TouchableOpacity } from 'react-native';
import { useFonts } from 'expo-font';
import { Ionicons } from '@expo/vector-icons';

type Props = { isSubmitting: boolean; onClose: () => void; onTransfer: () => void };

export default function BrokenWalletScreen({ isSubmitting, onClose, onTransfer }: Props) {
  const [loaded] = useFonts({
    InterBlack: require('../../assets/fonts/IBMPlexSansThai-SemiBold.ttf'),
  });
  const colorScheme = Appearance.getColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <View
      accessible={true}
      style={{ flex: 1, padding: 20, backgroundColor: isDark ? '#121212' : '#ffffff' }}
    >
      <TouchableOpacity onPress={onClose}>
        <Ionicons name="close" size={24} color="#242c40" />
      </TouchableOpacity>

      <Text style={{ fontFamily: 'Inter-Black', fontSize: 24, color: '#242c40' }}>
        My Wallet
      </Text>

      <View style={{ backgroundColor: '#ffffff', padding: 16, marginVertical: 12 }}>
        <Text>Balance</Text>
        <Text>$2,450</Text>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Settings"
        accessibilityHint="Tap here to open the settings menu"
        onPress={() => {}}
      >
        <Text accessibilityLabel="Settings">Settings</Text>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        disabled={isSubmitting}
        onPress={onTransfer}
        style={{ backgroundColor: '#2563eb', padding: 14, marginTop: 16 }}
      >
        <Text style={{ color: '#ffffff' }}>Submit Transfer</Text>
      </Pressable>
    </View>
  );
}
