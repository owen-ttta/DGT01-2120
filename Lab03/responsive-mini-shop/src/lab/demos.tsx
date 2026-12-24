import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, View } from 'react-native';

import { PRODUCTS } from '../products';
import BrokenResponsiveScreen from './BrokenResponsiveScreen';
import FixedResponsiveScreen from './FixedResponsiveScreen';

const FIELDS = ['ชื่อ', 'นามสกุล', 'อีเมล', 'เบอร์โทร', 'ที่อยู่', 'อำเภอ', 'จังหวัด', 'รหัสไปรษณีย์', 'หมายเหตุ'];

/** ฟอร์มยาว 9 ช่อง: fixed=false ใช้ KeyboardAvoidingView อย่างเดียว, fixed=true มี ScrollView อยู่ข้างใน */
function LongForm({ fixed }: { fixed: boolean }) {
  const [focused, setFocused] = useState('-');
  const fields = FIELDS.map((label) => (
    <View key={label}>
      <Text>{label}</Text>
      <TextInput
        onFocus={() => setFocused(label)}
        placeholder={label}
        style={{ borderWidth: 1, borderColor: '#8AA39B', borderRadius: 8, padding: 12, backgroundColor: '#FFFFFF' }}
      />
    </View>
  ));

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: '#EAF1EE', paddingTop: 48 }}>
      <Text style={{ paddingHorizontal: 16, fontWeight: '700' }}>กำลังพิมพ์ช่อง: {focused}</Text>
      {fixed ? (
        <ScrollView contentContainerStyle={{ padding: 16, gap: 10 }} keyboardShouldPersistTaps="handled">{fields}</ScrollView>
      ) : (
        <View style={{ padding: 16, gap: 10 }}>{fields}</View>
      )}
    </KeyboardAvoidingView>
  );
}

export const demos = {
  broken: () => <BrokenResponsiveScreen products={PRODUCTS} />,
  fixed: () => <FixedResponsiveScreen products={PRODUCTS} />,
  longFormBroken: () => <LongForm fixed={false} />,
  longFormFixed: () => <LongForm fixed />,
};

export const DEMO = null as keyof typeof demos | null;
