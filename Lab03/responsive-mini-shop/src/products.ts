export type Category = 'Audio' | 'Accessories';

export type Product = {
  id: string;
  name: string;
  category: Category;
  price: number;
  icon: 'headset' | 'radio' | 'mic' | 'watch' | 'battery-charging' | 'bag-handle' | 'musical-notes' | 'flash' | 'phone-portrait';
  tint: string;
};

export const PRODUCTS: Product[] = [
  { id: 'p1', name: 'หูฟังครอบหู Studio One', category: 'Audio', price: 2490, icon: 'headset', tint: '#DCE8F5' },
  { id: 'p2', name: 'ลำโพงพกพา Pebble', category: 'Audio', price: 1290, icon: 'radio', tint: '#F6E3D3' },
  { id: 'p3', name: 'สายนาฬิกาซิลิโคน', category: 'Accessories', price: 390, icon: 'watch', tint: '#DDEFE3' },
  { id: 'p4', name: 'ไมโครโฟน USB', category: 'Audio', price: 1890, icon: 'mic', tint: '#EADFF2' },
  { id: 'p5', name: 'พาวเวอร์แบงก์ 10,000 mAh', category: 'Accessories', price: 790, icon: 'battery-charging', tint: '#F7EBC8' },
  { id: 'p6', name: 'กระเป๋าใส่อุปกรณ์', category: 'Accessories', price: 550, icon: 'bag-handle', tint: '#F3DADA' },
  { id: 'p7', name: 'หูฟังไร้สาย Mini', category: 'Audio', price: 1590, icon: 'musical-notes', tint: '#D9EEF0' },
  { id: 'p8', name: 'หัวชาร์จเร็ว 30W', category: 'Accessories', price: 490, icon: 'flash', tint: '#E8E6DC' },
  { id: 'p9', name: 'เคสโทรศัพท์แบบใส', category: 'Accessories', price: 290, icon: 'phone-portrait', tint: '#DFE3F3' },
];
