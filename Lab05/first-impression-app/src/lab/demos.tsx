import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ComponentType } from 'react';

import BrokenApp from './BrokenApp';

function RealApp() {
  const App = require('../../App').default;
  return <App />;
}

export const demos: Record<'broken' | 'brokenStorageError' | 'fixedStorageError' | 'fixedSlowStorage', ComponentType> = {
  broken: BrokenApp,
  brokenStorageError: BrokenApp,
  fixedStorageError: RealApp,
  fixedSlowStorage: RealApp,
};

// เปลี่ยน null เป็นชื่อ demo ด้านบน เช่น 'broken'
export const DEMO = null as keyof typeof demos | null;

// จำลองกรณีอ่าน AsyncStorage ไม่ได้
if (DEMO?.endsWith('StorageError')) {
  AsyncStorage.getItem = () => Promise.reject(new Error('จำลอง: อ่าน Storage ไม่ได้'));
}

// จำลองเครื่องที่อ่าน AsyncStorage ช้า 1 วินาที เพื่อให้เห็นช่วงรอโหลดชัดๆ
if (DEMO?.endsWith('SlowStorage')) {
  const getItem = AsyncStorage.getItem.bind(AsyncStorage);
  AsyncStorage.getItem = async (key: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return getItem(key);
  };
}
