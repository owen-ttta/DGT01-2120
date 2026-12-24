import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '../theme/ThemeContext';
import { type } from '../theme/tokens';

type Transaction = { id: number; title: string; when: string; amount: number };

const AMOUNTS = [500, 1000, 2000];
const INITIAL: Transaction[] = [
  { id: 1, title: 'เงินเดือนพาร์ตไทม์', when: 'วันนี้ 09:15 น.', amount: 8500 },
  { id: 2, title: 'ค่าหอพัก', when: 'เมื่อวาน 18:40 น.', amount: -3200 },
  { id: 3, title: 'ร้านกาแฟ', when: 'เมื่อวาน 08:05 น.', amount: -65 },
];

const baht = (value: number) => `฿${Math.abs(value).toLocaleString('en-US', { minimumFractionDigits: 2 })}`;

export default function WalletOverviewScreen({ onOpenSettings }: { onOpenSettings: () => void }) {
  const { colors } = useTheme();
  const [balance, setBalance] = useState(24500);
  const [transactions, setTransactions] = useState(INITIAL);
  const [amount, setAmount] = useState<number | null>(null);
  const [slipOpen, setSlipOpen] = useState(true);
  const [message, setMessage] = useState('');
  const canTransfer = amount !== null && amount <= balance;

  const confirmTransfer = () => {
    if (amount === null) return;
    setBalance((value) => value - amount);
    setTransactions((list) => [{ id: Date.now(), title: 'โอนให้ มะลิ', when: 'เมื่อสักครู่', amount: -amount }, ...list]);
    setMessage(`โอน ${baht(amount)} ให้มะลิแล้ว`);
    setAmount(null);
  };

  const card = [styles.card, { backgroundColor: colors.card }];

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.between}>
          <Text accessibilityRole="header" style={[type.subhead, { color: colors.textPrimary }]}>กระเป๋าเงินของฉัน</Text>
          {/* ปุ่มมีข้อความอยู่แล้ว ใส่แค่ role ไม่ใส่ label ซ้ำ */}
          <Pressable accessibilityRole="button" onPress={onOpenSettings} style={styles.textButton}>
            <Text style={[type.body, { color: colors.primaryButton }]}>ตั้งค่า</Text>
          </Pressable>
        </View>

        {/* รวมป้ายกับตัวเลขเป็นหนึ่งจุดโฟกัส อ่านเป็นประโยคเดียว */}
        <View
          accessible={true}
          accessibilityLabel={`ยอดเงินคงเหลือ ${balance.toLocaleString('en-US')} บาท`}
          style={[styles.hero, { backgroundColor: colors.hero }]}>
          <Text style={[type.body, { color: colors.onHeroMuted }]}>ยอดเงินคงเหลือ</Text>
          <Text style={[type.heading, { color: colors.onHero }]}>{baht(balance)}</Text>
          <Text style={[type.caption, { color: colors.onHeroMuted }]}>บัญชีออมทรัพย์ (ข้อมูลตัวอย่าง)</Text>
        </View>

        {slipOpen && (
          <View style={card}>
            <View style={styles.between}>
              <View accessible={true} accessibilityLabel="สลิปล่าสุด ค่าหอพัก 3,200 บาท" style={styles.fill}>
                <Text style={[type.subhead, { color: colors.textPrimary }]}>สลิปล่าสุด</Text>
                <Text style={[type.caption, { color: colors.textSecondary }]}>ค่าหอพัก {baht(3200)}</Text>
              </View>
              <Pressable
                accessibilityHint="บันทึกไฟล์เป็น PDF"
                accessibilityLabel="ดาวน์โหลดสลิป"
                accessibilityRole="button"
                onPress={() => setMessage('จำลองการบันทึกสลิปเป็น PDF แล้ว')}
                style={styles.iconButton}>
                <Ionicons color={colors.textPrimary} name="download-outline" size={24} />
              </Pressable>
              <Pressable accessibilityLabel="ปิดสลิป" accessibilityRole="button" onPress={() => setSlipOpen(false)} style={styles.iconButton}>
                <Ionicons color={colors.textPrimary} name="close" size={24} />
              </Pressable>
            </View>
          </View>
        )}

        <View style={card}>
          <Text accessibilityRole="header" style={[type.subhead, { color: colors.textPrimary }]}>โอนให้ มะลิ</Text>
          <View accessibilityRole="radiogroup" style={styles.amounts}>
            {AMOUNTS.map((value) => {
              const selected = amount === value;
              return (
                <Pressable
                  accessibilityLabel={`${value.toLocaleString('en-US')} บาท`}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selected }}
                  key={value}
                  onPress={() => { setAmount(value); setMessage(''); }}
                  style={[styles.amount, { borderColor: selected ? colors.primaryButton : colors.border, borderWidth: selected ? 2 : 1 }]}>
                  <Text style={[type.body, { color: colors.textPrimary }]}>฿{value.toLocaleString('en-US')}</Text>
                </Pressable>
              );
            })}
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: !canTransfer }}
            disabled={!canTransfer}
            onPress={confirmTransfer}
            style={[styles.primary, { backgroundColor: canTransfer ? colors.primaryButton : colors.disabledButton }]}>
            <Text style={[type.subhead, { color: canTransfer ? colors.onPrimaryButton : colors.onDisabledButton }]}>ยืนยันการโอนเงิน</Text>
          </Pressable>
          <Text accessibilityLiveRegion="polite" style={[type.caption, { color: colors.textSecondary }]}>
            {message || (amount === null ? 'เลือกจำนวนเงินก่อนยืนยัน' : `จะโอน ${baht(amount)}`)}
          </Text>
        </View>

        <View style={card}>
          <Text accessibilityRole="header" style={[type.subhead, { color: colors.textPrimary }]}>รายการธุรกรรม</Text>
          {transactions.map((item) => (
            <View
              accessible={true}
              accessibilityLabel={`${item.title} ${item.amount > 0 ? 'รับเงิน' : 'จ่าย'} ${Math.abs(item.amount).toLocaleString('en-US')} บาท ${item.when}`}
              key={item.id}
              style={styles.between}>
              <View style={styles.fill}>
                <Text style={[type.body, { color: colors.textPrimary }]}>{item.title}</Text>
                <Text style={[type.caption, { color: colors.textSecondary }]}>{item.when}</Text>
              </View>
              <Text style={[type.body, { color: item.amount > 0 ? colors.income : colors.textPrimary }]}>
                {item.amount > 0 ? '+' : '−'}{baht(item.amount)}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { padding: 16, gap: 14 },
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 44 },
  textButton: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 8 },
  hero: { borderRadius: 22, padding: 22 },
  card: { borderRadius: 18, padding: 16, gap: 10 },
  iconButton: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  amounts: { flexDirection: 'row', gap: 8 },
  amount: { flex: 1, minHeight: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  primary: { minHeight: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
});
