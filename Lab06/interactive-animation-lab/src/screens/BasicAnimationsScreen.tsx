import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ActionButton, colors } from '../ui';

const FADE_MS = 600;
const FRICTION = 4;
const SPIN_MS = 1600;

export default function BasicAnimationsScreen() {
  // useState พร้อม initializer: สร้าง Animated.Value ครั้งเดียว ไม่ถูกสร้างใหม่ตอน re-render
  const [fade] = useState(() => new Animated.Value(0));
  const [scale] = useState(() => new Animated.Value(0.6));
  const [spin] = useState(() => new Animated.Value(0));
  const running = useRef<Animated.CompositeAnimation[]>([]);
  const pausedAt = useRef(0);
  const [status, setStatus] = useState<'พร้อมเริ่ม' | 'กำลังเล่น' | 'หยุดอยู่'>('พร้อมเริ่ม');

  const halt = () => {
    running.current.forEach((animation) => animation.stop());
    running.current = [];
  };

  const start = () => {
    if (running.current.length > 0) return;
    const entrance = Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: FADE_MS, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, friction: FRICTION, useNativeDriver: true }),
    ]);
    const turn = (duration: number) =>
      Animated.timing(spin, { toValue: 1, duration, easing: Easing.linear, useNativeDriver: true });
    // หมุนต่อจากมุมที่หยุดไว้ให้ครบรอบก่อน แล้วค่อยวนรอบเต็ม ไอคอนจึงไม่กระตุกกลับไป 0 องศา
    const finishTurn = turn(SPIN_MS * (1 - pausedAt.current));
    const rotation = Animated.loop(turn(SPIN_MS));
    running.current = [entrance, finishTurn, rotation];
    entrance.start();
    finishTurn.start(({ finished }) => {
      if (!finished) return;
      // native loop เริ่มจากค่าปัจจุบัน ถ้าไม่คืนเป็น 0 ก่อน จะวนจาก 1 ไป 1 คือไม่หมุน
      spin.setValue(0);
      rotation.start();
    });
    setStatus('กำลังเล่น');
  };

  const stop = () => {
    if (running.current.length === 0) return;
    halt();
    spin.stopAnimation((value) => {
      pausedAt.current = value % 1;
    });
    setStatus('หยุดอยู่');
  };

  const reset = () => {
    halt();
    fade.setValue(0);
    scale.setValue(0.6);
    spin.setValue(0);
    pausedAt.current = 0;
    setStatus('พร้อมเริ่ม');
  };

  // หยุดแอนิเมชันเมื่อออกจากหน้าจอ
  useEffect(() => () => running.current.forEach((animation) => animation.stop()), []);

  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.stage}>
        <Animated.View style={[styles.badge, { opacity: fade, transform: [{ scale }] }]}>
          <Animated.View style={{ transform: [{ rotate }] }}>
            <Ionicons name="sync" size={52} color={colors.accent} />
          </Animated.View>
          <Text style={styles.badgeTitle}>กำลังซิงก์คำสั่งซื้อ</Text>
          <Text style={styles.badgeText}>สินค้าใหม่ 3 รายการ</Text>
        </Animated.View>
      </View>

      <Text accessibilityLiveRegion="polite" style={styles.status}>สถานะ: {status}</Text>
      <View style={styles.actions}>
        <ActionButton label="Start" onPress={start} />
        <ActionButton label="Stop" onPress={stop} secondary />
        <ActionButton label="Reset" onPress={reset} secondary />
      </View>
      <Text style={styles.spec}>Fade: timing {FADE_MS} ms, opacity 0 → 1</Text>
      <Text style={styles.spec}>Scale: spring friction {FRICTION}, 0.6 → 1</Text>
      <Text style={styles.spec}>Rotate: loop {SPIN_MS} ms ต่อรอบ, Easing.linear</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 12 },
  stage: { height: 300, borderRadius: 20, backgroundColor: colors.track, alignItems: 'center', justifyContent: 'center' },
  badge: { width: 230, borderRadius: 24, backgroundColor: colors.surface, padding: 24, alignItems: 'center', gap: 8 },
  badgeTitle: { fontSize: 17, lineHeight: 28, fontWeight: '700', color: colors.ink },
  badgeText: { fontSize: 14, lineHeight: 22, color: colors.muted },
  status: { fontSize: 17, lineHeight: 28, fontWeight: '700', color: colors.ink, textAlign: 'center' },
  actions: { flexDirection: 'row', gap: 10, marginBottom: 8 },
  spec: { fontSize: 14, lineHeight: 22, color: colors.muted },
});
