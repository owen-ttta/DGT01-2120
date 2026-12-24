import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import HomeScreen from './src/HomeScreen';
import OnboardingScreen from './src/OnboardingScreen';
import { clearCompleted, readCompleted, saveCompleted } from './src/onboardingStorage';

// เรียกนอก component เพื่อให้ทันก่อน React render เฟรมแรก
SplashScreen.preventAutoHideAsync();

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [hasOnboarded, setHasOnboarded] = useState(false);

  useEffect(() => {
    const checkStatus = async () => {
      try {
        setHasOnboarded(await readCompleted());
      } catch (error) {
        // อ่านไม่ได้ก็ถือว่าเป็นผู้ใช้ใหม่ ดีกว่าค้างที่ Splash
        console.warn('อ่านสถานะ Onboarding ไม่สำเร็จ', error);
      } finally {
        setIsLoading(false);
      }
    };
    checkStatus();
  }, []);

  useEffect(() => {
    // effect นี้ทำงานหลัง commit หน้าจอจริงแล้ว จึงไม่มีเฟรมว่างคั่นระหว่าง Splash กับหน้าแรก
    if (!isLoading) SplashScreen.hideAsync();
  }, [isLoading]);

  const handleComplete = async () => {
    setHasOnboarded(true);
    try {
      await saveCompleted();
    } catch (error) {
      console.warn('บันทึกสถานะ Onboarding ไม่สำเร็จ จะแสดงอีกครั้งเมื่อเปิดแอปใหม่', error);
    }
  };

  const handleReset = async () => {
    try {
      await clearCompleted();
      setHasOnboarded(false);
    } catch (error) {
      console.warn('รีเซ็ตสถานะ Onboarding ไม่สำเร็จ', error);
    }
  };

  if (isLoading) return null;

  return (
    <SafeAreaProvider>
      {hasOnboarded ? <HomeScreen onReset={handleReset} /> : <OnboardingScreen onComplete={handleComplete} />}
    </SafeAreaProvider>
  );
}
