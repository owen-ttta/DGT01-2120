import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { Text, View } from 'react-native';

import BrokenWalletScreen from './BrokenWalletScreen';
import FixedWalletScreen from './FixedWalletScreen';

/** ข้อ 3.1: จำลองโหลดฟอนต์ไม่สำเร็จ ด้วยที่อยู่ไฟล์ที่ไม่มีอยู่จริง */

function BadFont({ checkError }: { checkError: boolean }) {
  const [loaded, error] = useFonts({ BadFont: 'http://127.0.0.1:9/missing.ttf' });
  const ready = checkError ? loaded || !!error : loaded;

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#FFFFFF' }}>
      <Text style={{ fontFamily: loaded ? 'BadFont' : undefined, fontSize: 26 }}>กระเป๋าเงินของฉัน</Text>
      <Text style={{ fontSize: 16 }}>{error ? 'โหลดฟอนต์ไม่สำเร็จ ใช้ฟอนต์ระบบแทน' : 'โหลดฟอนต์สำเร็จ'}</Text>
    </View>
  );
}

export const demos = {
  broken: () => <BrokenWalletScreen isSubmitting={false} onClose={() => {}} onTransfer={() => {}} />,
  brokenSubmitting: () => <BrokenWalletScreen isSubmitting onClose={() => {}} onTransfer={() => {}} />,
  fixed: () => <FixedWalletScreen isSubmitting={false} onClose={() => {}} onTransfer={() => {}} />,
  fixedSubmitting: () => <FixedWalletScreen isSubmitting onClose={() => {}} onTransfer={() => {}} />,
  badFontStuck: () => <BadFont checkError={false} />,
  badFontHandled: () => <BadFont checkError />,
};

// เปลี่ยน null เป็นชื่อ demo ด้านบน เช่น 'broken'
export const DEMO = null as keyof typeof demos | null;

if (DEMO?.startsWith('badFont')) SplashScreen.preventAutoHideAsync();
