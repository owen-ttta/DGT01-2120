import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useLayoutMode } from '../useLayoutMode';

export default function ResponsiveLoginScreen({ onSignIn }: { onSignIn: () => void }) {
  const { isTablet } = useLayoutMode();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const canSubmit = email.includes('@') && password.length > 0;

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={styles.fill} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        {/* ScrollView ทำให้ยังเลื่อนถึงปุ่มได้เมื่อคีย์บอร์ดกินพื้นที่จนฟอร์มไม่พอดีจอ */}
        <ScrollView
          contentContainerStyle={[styles.content, isTablet && styles.contentTablet]}
          keyboardShouldPersistTaps="handled">
          <View style={[styles.brand, isTablet && styles.brandTablet]}>
            <View style={styles.logo}>
              <Ionicons name="storefront" size={30} color="#FFFFFF" />
            </View>
            <Text style={styles.brandName}>Mini Shop</Text>
            <Text style={styles.brandHint}>
              {isTablet ? 'จัดการร้านค้าและคำสั่งซื้อของคุณได้ในหน้าจอเดียว' : 'สวัสดี! เข้าสู่ระบบเพื่อเลือกซื้อสินค้า'}
            </Text>
          </View>

          <View style={[styles.formArea, isTablet && styles.formAreaTablet]}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>เข้าสู่ระบบ</Text>
              <Text style={styles.label}>อีเมล</Text>
              <TextInput
                accessibilityLabel="อีเมล"
                autoCapitalize="none"
                keyboardType="email-address"
                onChangeText={setEmail}
                placeholder="name@example.com"
                placeholderTextColor="#6B7280"
                style={styles.input}
                value={email}
              />
              <Text style={styles.label}>รหัสผ่าน</Text>
              <TextInput
                accessibilityLabel="รหัสผ่าน"
                onChangeText={setPassword}
                placeholder="รหัสผ่าน"
                placeholderTextColor="#6B7280"
                secureTextEntry
                style={styles.input}
                value={password}
              />
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: !canSubmit }}
                disabled={!canSubmit}
                onPress={onSignIn}
                style={[styles.button, !canSubmit && styles.buttonDisabled]}>
                <Text style={styles.buttonText}>เข้าสู่ระบบ</Text>
              </Pressable>
              <Text style={styles.note}>แอปตัวอย่าง: ใช้อีเมลและรหัสผ่านใดก็ได้</Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#EAF1EE' },
  fill: { flex: 1 },
  content: { flexGrow: 1, flexDirection: 'column', justifyContent: 'center', padding: 24, gap: 28 },
  contentTablet: { flexDirection: 'row', padding: 0, gap: 0 },
  brand: { alignItems: 'center', gap: 10 },
  brandTablet: { flex: 1, justifyContent: 'center', backgroundColor: '#CFE2DA', padding: 40 },
  logo: { width: 64, height: 64, borderRadius: 18, backgroundColor: '#17594A', alignItems: 'center', justifyContent: 'center' },
  brandName: { fontSize: 30, fontWeight: '700', color: '#12352D' },
  brandHint: { fontSize: 16, lineHeight: 25, color: '#33564D', textAlign: 'center', maxWidth: 380 },
  formArea: { alignItems: 'center' },
  formAreaTablet: { flex: 1, justifyContent: 'center', padding: 40 },
  card: { width: '100%', maxWidth: 400, backgroundColor: '#FFFFFF', borderRadius: 20, padding: 24, gap: 8 },
  cardTitle: { fontSize: 22, lineHeight: 32, fontWeight: '700', color: '#12352D', marginBottom: 8 },
  label: { fontSize: 14, lineHeight: 22, color: '#33564D' },
  input: { width: '100%', minHeight: 48, borderWidth: 1, borderColor: '#A9BDB6', borderRadius: 10, paddingHorizontal: 14, fontSize: 16, color: '#12352D', marginBottom: 8 },
  button: { minHeight: 50, borderRadius: 10, backgroundColor: '#17594A', alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  buttonDisabled: { backgroundColor: '#71827C' },
  buttonText: { color: '#FFFFFF', fontSize: 16, lineHeight: 26, fontWeight: '700' },
  note: { fontSize: 13, lineHeight: 21, color: '#55706A', textAlign: 'center', marginTop: 6 },
});
