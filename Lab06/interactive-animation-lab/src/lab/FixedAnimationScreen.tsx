// โค้ดข้อ 1.1 ที่แก้แล้ว
import { useEffect, useState } from 'react';
import { Animated, Button, Easing, Text, View } from 'react-native';

export default function FixedAnimationScreen() {
  const [count, setCount] = useState(0);
  const [fadeAnim] = useState(() => new Animated.Value(0));
  const [scaleAnim] = useState(() => new Animated.Value(0.6));
  const [rotateAnim] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const animation = Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
        Animated.spring(scaleAnim, { toValue: 1, friction: 5, useNativeDriver: true }),
      ]),
      // loop ไม่มีวันจบ จึงต้องอยู่ท้ายสุดของ sequence
      Animated.loop(
        Animated.timing(rotateAnim, { toValue: 1, duration: 1000, easing: Easing.linear, useNativeDriver: true }),
      ),
    ]);
    animation.start();
    return () => animation.stop();
  }, [fadeAnim, scaleAnim, rotateAnim]);

  const rotate = rotateAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 40 }}>
      <Animated.View
        style={{ width: 120, height: 120, backgroundColor: '#0aad9c', opacity: fadeAnim, transform: [{ rotate }, { scale: scaleAnim }] }}>
        <Text>Success</Text>
      </Animated.View>
      <Button title={`Tap count: ${count}`} onPress={() => setCount((value) => value + 1)} />
    </View>
  );
}
