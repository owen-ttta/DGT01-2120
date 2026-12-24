// @ts-nocheck โค้ดต้นฉบับจากใบงาน Lab 6 ข้อ 1.1 (มีบั๊กโดยตั้งใจ ใช้สำหรับจับภาพอาการเท่านั้น)
import React, { useState, useEffect } from 'react';
import { Animated, View, Text, Button } from 'react-native';

export default function BrokenAnimationScreen() {
  const [count, setCount] = useState(0);
  const fadeAnim = new Animated.Value(0);
  const [scaleAnim] = useState(new Animated.Value(0));
  const [rotateAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 2000,
      }),
      Animated.loop(
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        })
      ),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }),
    ]);
  }, []);

  const animatedStyle = {
    opacity: fadeAnim,
    transform: [{ rotate: rotateAnim }, { scale: scaleAnim }],
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <View style={[{ width: 120, height: 120, backgroundColor: '#0aad9c' }, animatedStyle]}>
        <Text style={{ color: '#fff' }}>Success</Text>
      </View>
      <Button title={`Tap count: ${count}`} onPress={() => setCount(count + 1)} />
    </View>
  );
}
