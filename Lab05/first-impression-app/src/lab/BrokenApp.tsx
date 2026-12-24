// โค้ดต้นฉบับจากใบงาน Lab 5 ข้อ 1.1 (มีบั๊กโดยตั้งใจ ใช้สำหรับจับภาพอาการเท่านั้น)
import React, { useState, useEffect } from 'react';
import { View, Text, Image, ActivityIndicator } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Onboarding from 'react-native-onboarding-swiper';

export default function BrokenApp() {
  SplashScreen.preventAutoHideAsync();

  const [isLoading, setIsLoading] = useState(false);
  const [hasOnboarded, setHasOnboarded] = useState(false);

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const value = await AsyncStorage.getItem('@has_completed_onboarding');
        // @ts-expect-error บั๊กจากใบงาน: เทียบ string กับ boolean
        if (value === true) {
          setHasOnboarded(true);
        }
        setIsLoading(false);
        await SplashScreen.hideAsync();
      } catch (error) {
        console.error('Error reading status:', error);
      }
    };
    checkStatus();
  }, []);

  const handleDone = async () => {
    await AsyncStorage.setItem('@has_complete_onboarding', 'true');
    setHasOnboarded(true);
  };

  if (isLoading) {
    return <ActivityIndicator size="large" />;
  }

  if (!hasOnboarded) {
    return (
      <Onboarding
        onDone={handleDone}
        onSkip={() => setHasOnboarded(true)}
        pages={[
          {
            backgroundColor: '#a6e4d0',
            image: <Image source={{ uri: 'https://picsum.photos/id/237/200/300' }} style={{ width: 200, height: 200 }} />,
            title: 'Welcome',
            subtitle: 'Explore all features in one place.',
          },
        ]}
      />
    );
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home Screen</Text>
    </View>
  );
}
