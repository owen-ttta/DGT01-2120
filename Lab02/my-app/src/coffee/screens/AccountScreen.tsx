import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AppButton from '../components/AppButton';
import { COLORS, FONT, SPACE } from '../theme';

export default function AccountScreen() {
  const [status, setStatus] = useState('');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.profile}>
        <MaterialCommunityIcons name="account-circle" size={72} color={COLORS.primary} />
        <Text style={styles.title}>Suranaree Student</Text>
        <Text style={styles.caption}>Member since 2026</Text>
      </View>

      {/* Button hierarchy: one Primary CTA, secondary action as a bold text link */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Edit Profile</Text>
        <Text style={styles.body}>Update your name, email and favourite drinks.</Text>
        <View style={styles.actions}>
          <AppButton title="Not now" variant="link" onPress={() => setStatus('Maybe later!')} />
          <AppButton title="Edit Profile" onPress={() => setStatus('Opening profile editor…')} />
        </View>
      </View>

      {/* Colour psychology: neutral Cancel vs red destructive Delete */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Delete Account</Text>
        <Text style={styles.body}>
          This removes your points and order history. You can’t undo this.
        </Text>
        <View style={styles.actions}>
          <AppButton title="Cancel" variant="neutral" onPress={() => setStatus('Cancelled. Your account is safe.')} />
          <AppButton title="Delete" variant="danger" onPress={() => setStatus('Demo only — nothing was deleted.')} />
        </View>
      </View>

      {status !== '' && <Text style={styles.status}>{status}</Text>}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACE.md,
  },
  profile: {
    alignItems: 'center',
    marginVertical: SPACE.lg,
    gap: SPACE.xs,
  },
  title: {
    fontSize: FONT.heading,
    fontWeight: '700',
    color: COLORS.text,
  },
  caption: {
    fontSize: FONT.caption,
    color: COLORS.textMuted,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACE.md,
    marginBottom: SPACE.md,
    gap: SPACE.sm,
  },
  cardTitle: {
    fontSize: FONT.body,
    fontWeight: '700',
    color: COLORS.text,
  },
  body: {
    fontSize: FONT.body,
    color: COLORS.textMuted,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: SPACE.sm,
    marginTop: SPACE.sm,
  },
  status: {
    fontSize: FONT.caption,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
});
