export type Category = 'All' | 'Coffee' | 'Matcha' | 'Bakery';

export type Drink = {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: Exclude<Category, 'All'>;
  image: string;
  details: string[];
};

export const CATEGORIES: Category[] = ['All', 'Coffee', 'Matcha', 'Bakery'];

const img = (id: string) => `https://images.unsplash.com/${id}?w=600&q=80`;

export const DRINKS: Drink[] = [
  {
    id: 'caramel-latte',
    name: 'Iced Caramel Latte',
    tagline: 'Only 2 cups left!',
    price: 65,
    category: 'Coffee',
    image: img('photo-1461023058943-07fcbe16d735'),
    details: [
      'Freshly roasted Arabica beans from the northern highlands.',
      'Blended with cold milk and a touch of caramel.',
      'Served over ice — a smooth afternoon boost.',
    ],
  },
  {
    id: 'matcha',
    name: 'Matcha Green Tea',
    tagline: 'Freshly whisked',
    price: 75,
    category: 'Matcha',
    image: img('photo-1515823064-d6e0c04616a7'),
    details: [
      'Ceremonial-grade matcha from Uji, Japan.',
      'Whisked to order for a creamy foam.',
      'Lightly sweet, rich and earthy.',
    ],
  },
  {
    id: 'cold-brew',
    name: 'Cold Brew Tonic',
    tagline: 'Refreshing citrus blend',
    price: 70,
    category: 'Coffee',
    image: img('photo-1517701604599-bb29b565090c'),
    details: [
      'Steeped for 18 hours for a low-acid taste.',
      'Topped with sparkling tonic and orange peel.',
      'Bright, bubbly and refreshing.',
    ],
  },
  {
    id: 'croissant',
    name: 'Butter Croissant',
    tagline: 'Baked fresh every morning',
    price: 55,
    category: 'Bakery',
    image: img('photo-1555507036-ab1f4038808a'),
    details: [
      'Made with French butter and 27 flaky layers.',
      'Baked fresh in our kitchen every morning.',
      'Perfect with any coffee on the menu.',
    ],
  },
  {
    id: 'americano',
    name: 'Hot Americano',
    tagline: 'Bold and simple',
    price: 50,
    category: 'Coffee',
    image: img('photo-1509042239860-f550ce710b93'),
    details: [
      'Double shot of our house espresso.',
      'Topped with hot water for a clean finish.',
      'Ask for an extra shot anytime.',
    ],
  },
];

export const findDrink = (id?: string) => DRINKS.find((d) => d.id === id) ?? DRINKS[0];

export const relatedDrink = (id: string) => {
  const index = DRINKS.findIndex((d) => d.id === id);
  return DRINKS[(index + 1) % DRINKS.length];
};
