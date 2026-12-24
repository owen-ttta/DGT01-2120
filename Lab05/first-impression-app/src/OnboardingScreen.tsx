import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Onboarding from 'react-native-onboarding-swiper';
import { SafeAreaView } from 'react-native-safe-area-context';

type IconName = 'leaf' | 'water' | 'checkmark-done';

// เป็น component ไม่ใช่ฟังก์ชันที่เรียกทันที เพราะ PAGES ถูกสร้างก่อน styles ด้านล่างไฟล์
function Art({ name, color }: { name: IconName; color: string }) {
  return (
    <View style={styles.art}>
      <Ionicons name={name} size={96} color={color} />
    </View>
  );
}

const PAGES = [
  {
    backgroundColor: '#F4F1DE',
    image: <Art name="leaf" color="#1D5C3F" />,
    title: 'ต้นไม้รอดทุกต้น',
    subtitle: 'รวมต้นไม้ทั้งบ้านไว้ในรายการเดียว',
  },
  {
    backgroundColor: '#D5ECF5',
    image: <Art name="water" color="#1B6A8C" />,
    title: 'รู้ว่าวันนี้ต้องรดต้นไหน',
    subtitle: 'เปิดแอปแล้วเห็นเฉพาะต้นที่ถึงรอบรดน้ำ',
  },
  {
    backgroundColor: '#D9EBD2',
    image: <Art name="checkmark-done" color="#1D5C3F" />,
    title: 'แตะครั้งเดียวก็เสร็จ',
    subtitle: 'รดแล้วแตะติ๊ก ไม่ต้องจำเอง',
  },
];

export default function OnboardingScreen({ onComplete }: { onComplete: () => void }) {
  const [page, setPage] = useState(0);

  return (
    // edges bottom กันปุ่มข้ามและเริ่มใช้งานไม่ให้ทับแถบ gesture และใช้สีพื้นเดียวกับหน้าปัจจุบัน
    <SafeAreaView edges={['bottom']} style={[styles.safe, { backgroundColor: PAGES[page].backgroundColor }]}>
      <Onboarding
        bottomBarHighlight={false}
        doneLabel="เริ่มใช้งาน"
        nextLabel="ถัดไป"
        onDone={onComplete}
        onSkip={onComplete}
        pageIndexCallback={setPage}
        pages={PAGES}
        skipLabel="ข้าม"
        subTitleStyles={styles.subtitle}
        titleStyles={styles.title}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  art: { width: 200, height: 200, borderRadius: 100, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 28, lineHeight: 44, fontWeight: '700', color: '#17301F' },
  subtitle: { fontSize: 17, lineHeight: 29, color: '#3C5244' },
});
