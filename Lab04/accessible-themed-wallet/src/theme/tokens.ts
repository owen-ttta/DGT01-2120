/** ชื่อ key ตามความหมาย ทั้งสองโหมดต้องมี key ชุดเดียวกัน (บังคับด้วย type Palette) */
const light = {
  background: '#F3F5FA',
  card: '#FFFFFF',
  hero: '#1F3A8A',
  onHero: '#FFFFFF',
  onHeroMuted: '#D3DDF8',
  textPrimary: '#151B2C',
  textSecondary: '#4B556E',
  border: '#8791A8',
  primaryButton: '#1F3A8A',
  onPrimaryButton: '#FFFFFF',
  disabledButton: '#D9DEE9',
  onDisabledButton: '#4B556E',
  income: '#176A43',
};

export type Palette = Record<keyof typeof light, string>;

const dark: Palette = {
  background: '#10131C',
  card: '#1B2030',
  hero: '#26345F',
  onHero: '#FFFFFF',
  onHeroMuted: '#C6D1F0',
  textPrimary: '#F1F3F9',
  textSecondary: '#B3BBD0',
  border: '#737D98',
  primaryButton: '#A9BEFF',
  onPrimaryButton: '#10131C',
  disabledButton: '#30374A',
  onDisabledButton: '#B3BBD0',
  income: '#7FD9A8',
};

export const palettes = { light, dark };

/** ลำดับชั้นตัวอักษร 3 ระดับ แต่ละระดับต่างกันทั้งฟอนต์ ขนาด และสีที่ใช้คู่กัน */
export const type = {
  heading: { fontFamily: 'PlexThai-SemiBold', fontSize: 34, lineHeight: 50 },
  subhead: { fontFamily: 'PlexThai-SemiBold', fontSize: 18, lineHeight: 30 },
  body: { fontFamily: 'PlexThai-Regular', fontSize: 16, lineHeight: 27 },
  caption: { fontFamily: 'PlexThai-Regular', fontSize: 13, lineHeight: 22 },
} as const;
