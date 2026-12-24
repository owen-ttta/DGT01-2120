import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import MiniShopScreen from './src/screens/MiniShopScreen';
import ResponsiveLoginScreen from './src/screens/ResponsiveLoginScreen';

export default function App() {
  const [signedIn, setSignedIn] = useState(false);

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      {signedIn ? (
        <MiniShopScreen onSignOut={() => setSignedIn(false)} />
      ) : (
        <ResponsiveLoginScreen onSignIn={() => setSignedIn(true)} />
      )}
    </SafeAreaProvider>
  );
}
