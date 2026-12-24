import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import ThemeAccessibilitySettingsScreen from './src/screens/ThemeAccessibilitySettingsScreen';
import WalletOverviewScreen from './src/screens/WalletOverviewScreen';
import { ThemeProvider, useTheme } from './src/theme/ThemeContext';

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [loaded, error] = useFonts({
    'PlexThai-Regular': require('./assets/fonts/IBMPlexSansThai-Regular.ttf'),
    'PlexThai-SemiBold': require('./assets/fonts/IBMPlexSansThai-SemiBold.ttf'),
  });

  useEffect(() => {
    // เช็ก error ด้วย ไม่อย่างนั้นถ้าฟอนต์เสียแอปจะค้างที่ Splash ตลอดไป
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <Root />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

function Root() {
  const { scheme } = useTheme();
  const [screen, setScreen] = useState<'wallet' | 'settings'>('wallet');

  return (
    <>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      {screen === 'wallet' ? (
        <WalletOverviewScreen onOpenSettings={() => setScreen('settings')} />
      ) : (
        <ThemeAccessibilitySettingsScreen onBack={() => setScreen('wallet')} />
      )}
    </>
  );
}
