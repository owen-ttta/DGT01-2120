import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ActionButton, colors } from '../ui';

type Mode = 'parallel' | 'sequence';

const FADE_MS = 300;
const FRICTION = 5;
const ROTATE_MS = 500;

export default function ChoreographyScreen() {
  const [fade] = useState(() => new Animated.Value(1));
  const [scale] = useState(() => new Animated.Value(1));
  const [rotation] = useState(() => new Animated.Value(1));
  const current = useRef<Animated.CompositeAnimation | null>(null);
  const [mode, setMode] = useState<Mode | null>(null);
  const [playing, setPlaying] = useState(false);

  const run = (next: Mode) => {
    current.current?.stop();
    // รีเซ็ตทุกครั้งก่อนเล่น โดย scale เริ่มที่ 0.6 ไม่ใช่ 0
    // ใน sequence ช่วง fade มาก่อน scale ถ้า scale เป็น 0 จะมองไม่เห็น fade เลย
    fade.setValue(0);
    scale.setValue(0.6);
    rotation.setValue(0);

    const steps = [
      Animated.timing(fade, { toValue: 1, duration: FADE_MS, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, friction: FRICTION, useNativeDriver: true }),
      Animated.timing(rotation, { toValue: 1, duration: ROTATE_MS, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
    ];
    const animation = next === 'parallel' ? Animated.parallel(steps) : Animated.sequence(steps);
    current.current = animation;
    setMode(next);
    setPlaying(true);
    // finished เป็น false เมื่อถูกกดเล่นใหม่กลางคัน จึงไม่ไปปิดสถานะของรอบใหม่
    animation.start(({ finished }) => finished && setPlaying(false));
  };

  useEffect(() => () => current.current?.stop(), []);

  const rotate = rotation.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const title = mode === null ? 'ยังไม่ได้เล่น' : `${playing ? 'กำลังเล่น' : 'เล่นจบแล้ว'}: ${mode === 'parallel' ? 'Parallel' : 'Sequence'}`;

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.stage}>
        <Animated.View style={[styles.mark, { opacity: fade, transform: [{ scale }, { rotate }] }]}>
          <Ionicons name="checkmark" size={76} color="#FFFFFF" />
        </Animated.View>
      </View>
      <View style={styles.actions}>
        <ActionButton label="Run Parallel" onPress={() => run('parallel')} />
        <ActionButton label="Run Sequence" onPress={() => run('sequence')} secondary />
      </View>
      <View style={styles.info}>
        <Text accessibilityLiveRegion="polite" style={styles.status}>{title}</Text>
        <Text style={styles.spec}>
          {mode === 'sequence' ? 'เล่นทีละขั้น: fade → scale → rotate' : mode === 'parallel' ? 'fade, scale และ rotate เริ่มพร้อมกัน' : 'เลือกโหมดเพื่อเปรียบเทียบ'}
        </Text>
        <Text style={styles.spec}>fade duration {FADE_MS} ms</Text>
        <Text style={styles.spec}>scale friction {FRICTION}</Text>
        <Text style={styles.spec}>rotate duration {ROTATE_MS} ms</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 16 },
  stage: { height: 300, borderRadius: 20, backgroundColor: colors.track, alignItems: 'center', justifyContent: 'center' },
  mark: { width: 140, height: 140, borderRadius: 40, backgroundColor: colors.success, alignItems: 'center', justifyContent: 'center' },
  actions: { flexDirection: 'row', gap: 10 },
  info: { gap: 2 },
  status: { fontSize: 17, lineHeight: 28, fontWeight: '700', color: colors.ink },
  spec: { fontSize: 14, lineHeight: 22, color: colors.muted },
});
