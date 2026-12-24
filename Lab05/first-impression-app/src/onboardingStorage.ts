import AsyncStorage from '@react-native-async-storage/async-storage';

// ใช้ค่าคงที่เดียวทั้งอ่าน เขียน และลบ กันพิมพ์ชื่อ key ไม่ตรงกัน
export const ONBOARDING_COMPLETED_KEY = '@has_completed_onboarding';

// AsyncStorage เก็บได้เฉพาะ string จึงต้องเทียบกับ 'true' ไม่ใช่ true
export const readCompleted = async () => (await AsyncStorage.getItem(ONBOARDING_COMPLETED_KEY)) === 'true';
export const saveCompleted = () => AsyncStorage.setItem(ONBOARDING_COMPLETED_KEY, 'true');
export const clearCompleted = () => AsyncStorage.removeItem(ONBOARDING_COMPLETED_KEY);
