import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import BasicAnimationsScreen from './src/screens/BasicAnimationsScreen';
import ChoreographyScreen from './src/screens/ChoreographyScreen';
import { colors } from './src/ui';

const TABS = [
  { id: 'basic', label: 'Basic' },
  { id: 'choreography', label: 'Choreography' },
] as const;

export default function App() {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('basic');

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safe}>
        <View accessibilityRole="tablist" style={styles.tabs}>
          {TABS.map((item) => (
            <Pressable
              accessibilityRole="tab"
              accessibilityState={{ selected: tab === item.id }}
              key={item.id}
              onPress={() => setTab(item.id)}
              style={[styles.tab, tab === item.id && styles.tabActive]}>
              <Text style={[styles.tabText, tab === item.id && styles.tabTextActive]}>{item.label}</Text>
            </Pressable>
          ))}
        </View>
        {tab === 'basic' ? <BasicAnimationsScreen /> : <ChoreographyScreen />}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  tabs: { flexDirection: 'row', margin: 16, padding: 4, borderRadius: 14, backgroundColor: colors.track },
  tab: { flex: 1, minHeight: 44, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  tabActive: { backgroundColor: colors.surface },
  tabText: { fontSize: 15, color: colors.muted },
  tabTextActive: { color: colors.ink, fontWeight: '700' },
});
