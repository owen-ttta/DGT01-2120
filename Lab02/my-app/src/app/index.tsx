import { NavigationContainer, NavigationIndependentTree } from '@react-navigation/native';

import RootTabs from '@/coffee/navigation/RootTabs';

// Lab 2: the app's screens use React Navigation (Bottom Tabs + Stack),
// mounted as an independent tree inside this single Expo Router route.
export default function App() {
  return (
    <NavigationIndependentTree>
      <NavigationContainer>
        <RootTabs />
      </NavigationContainer>
    </NavigationIndependentTree>
  );
}
