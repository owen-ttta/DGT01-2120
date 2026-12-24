import { registerRootComponent } from 'expo';

import { DEMO, demos } from './src/lab/demos';

// ปกติ DEMO เป็น null และเปิดแอปจริง ตั้งค่าใน src/lab/demos.tsx เพื่อเปิดหน้าสาธิตบั๊กประกอบสไลด์
// ใช้ require ตรงนี้เพื่อไม่ให้ App.tsx ไปสั่ง SplashScreen ระหว่างเปิดหน้าสาธิต
registerRootComponent(DEMO ? demos[DEMO] : require('./App').default);
