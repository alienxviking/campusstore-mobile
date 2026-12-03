export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: 'stationery',
    name: 'Stationery',
    image: 'https://images.unsplash.com/photo-1521669145854-0bd392445939?w=600&q=70&fit=crop',
  },
  {
    id: 'snacks',
    name: 'Snacks',
    image: 'https://images.unsplash.com/photo-1579384264577-79580c9d3a36?w=600&q=70&fit=crop',
  },
  {
    id: 'study-gear',
    name: 'Study Gear',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&q=70&fit=crop',
  },
  {
    id: 'bottles',
    name: 'Bottles & Mugs',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=70&fit=crop',
  },
  {
    id: 'room',
    name: 'Room Essentials',
    image: 'https://images.unsplash.com/photo-1765547683044-6238c6ccf3c5?w=600&q=70&fit=crop',
  },
  {
    id: 'merch',
    name: 'Campus Merch',
    image: 'https://images.unsplash.com/photo-1635439714465-3ed3e6a122e3?w=600&q=70&fit=crop',
  },
];
