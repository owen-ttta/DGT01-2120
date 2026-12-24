import { useEffect, useState } from 'react';
import { Animated, Button, Easing, Text, View } from 'react-native';

import BrokenAnimationScreen from './BrokenAnimationScreen';
import FixedAnimationScreen from './FixedAnimationScreen';

/** ข้อ 1.1: Animated.Value ที่สร้างใน render เทียบกับที่เก็บใน state แล้วกดปุ่มให้ re-render */
function ValueInRender() {
  const [count, setCount] = useState(0);
  const inRender = new Animated.Value(0);
  const [inState] = useState(() => new Animated.Value(0));

  useEffect(() => {
    Animated.parallel([
      Animated.timing(inRender, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(inState, { toValue: 1, duration: 800, useNativeDriver: true }),
    ]).start();
    // ตั้งใจให้ทำงานครั้งเดียวเหมือนโค้ดในใบงาน
  }, []);

  const box = { width: 220, padding: 20, marginBottom: 16, backgroundColor: '#0aad9c' };
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>สร้างใน render:</Text>
      <Animated.View style={[box, { opacity: inRender }]}><Text>Success A</Text></Animated.View>
      <Text>เก็บใน useState:</Text>
      <Animated.View style={[box, { opacity: inState }]}><Text>Success B</Text></Animated.View>
      <Button title={`Tap count: ${count}`} onPress={() => setCount(count + 1)} />
    </View>
  );
}

/** ข้อ 1.1: loop ก่อน spring ใน sequence เทียบกับ loop ไว้ท้ายสุด */
function LoopInSequence() {
  const [a] = useState(() => ({ spin: new Animated.Value(0), scale: new Animated.Value(0.3) }));
  const [b] = useState(() => ({ spin: new Animated.Value(0), scale: new Animated.Value(0.3) }));

  useEffect(() => {
    const loop = (v: Animated.Value) =>
      Animated.loop(Animated.timing(v, { toValue: 1, duration: 1000, easing: Easing.linear, useNativeDriver: true }));
    const spring = (v: Animated.Value) => Animated.spring(v, { toValue: 1, friction: 3, useNativeDriver: true });
    const wrong = Animated.sequence([loop(a.spin), spring(a.scale)]);
    const right = Animated.sequence([spring(b.scale), loop(b.spin)]);
    wrong.start();
    right.start();
    return () => { wrong.stop(); right.stop(); };
  }, [a, b]);

  const box = (v: typeof a) => ({
    width: 140, height: 140, margin: 16, backgroundColor: '#0aad9c',
    transform: [{ rotate: v.spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) }, { scale: v.scale }],
  });
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>loop → spring (scale ค้างที่ 0.3)</Text>
      <Animated.View style={box(a)} />
      <Text>spring → loop (scale ถึง 1)</Text>
      <Animated.View style={box(b)} />
    </View>
  );
}

export const demos = {
  broken: BrokenAnimationScreen,
  fixed: FixedAnimationScreen,
  valueInRender: ValueInRender,
  loopInSequence: LoopInSequence,
};

export const DEMO = null as keyof typeof demos | null;
