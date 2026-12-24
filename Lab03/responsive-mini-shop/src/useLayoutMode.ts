import { useWindowDimensions } from 'react-native';

export const TABLET_BREAKPOINT = 768;

/** อ่านขนาดหน้าต่างแบบ reactive: หมุนจอหรือย่อหน้าต่างแล้ว component จะ render ใหม่เอง */
export function useLayoutMode() {
  const { width, height } = useWindowDimensions();
  return { width, height, isTablet: width >= TABLET_BREAKPOINT };
}
