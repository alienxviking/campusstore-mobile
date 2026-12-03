export type Product = {
  id: string;
  categoryId: string; // must match the id of a Category in categories.ts
  name: string;
  price: number; // in rupees, the ₹ sign is added in the UI
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 'p1',
    categoryId: 'stationery',
    name: 'Spiral Notebook A5',
    price: 85,
    quantity: '160 pages',
    image: 'https://images.unsplash.com/photo-1612367980327-7454a7276aa7?w=400&q=70&fit=crop',
  },
  {
    id: 'p2',
    categoryId: 'stationery',
    name: 'Gel Pen Set',
    price: 120,
    quantity: '10 pens',
    image: 'https://images.unsplash.com/photo-1522363890879-4bf9c65ee3f8?w=400&q=70&fit=crop',
  },
  {
    id: 'p3',
    categoryId: 'stationery',
    name: 'Sticky Notes Pack',
    price: 60,
    quantity: '5 pads x 100 sheets',
    image: 'https://images.unsplash.com/photo-1568219557405-376e23e4f7cf?w=400&q=70&fit=crop',
  },
  {
    id: 'p4',
    categoryId: 'snacks',
    name: 'Masala Potato Chips',
    price: 20,
    quantity: '52 g',
    image: 'https://images.unsplash.com/photo-1708746333830-6a40a841e810?w=400&q=70&fit=crop',
  },
  {
    id: 'p5',
    categoryId: 'snacks',
    name: 'Cup Noodles',
    price: 50,
    quantity: '70 g cup',
    image: 'https://images.unsplash.com/photo-1761579339698-76489ea1bce8?w=400&q=70&fit=crop',
  },
  {
    id: 'p6',
    categoryId: 'snacks',
    name: 'Oats & Honey Granola Bar',
    price: 35,
    quantity: '1 bar, 40 g',
    image: 'https://images.unsplash.com/photo-1633360821154-1935fb5671e6?w=400&q=70&fit=crop',
  },
  {
    id: 'p7',
    categoryId: 'study-gear',
    name: 'Scientific Calculator',
    price: 650,
    quantity: '1 unit',
    image: 'https://images.unsplash.com/photo-1574607383077-47ddc2dc51c4?w=400&q=70&fit=crop',
  },
  {
    id: 'p8',
    categoryId: 'study-gear',
    name: 'Wired Headphones',
    price: 499,
    quantity: '1 pair',
    image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&q=70&fit=crop',
  },
  {
    id: 'p9',
    categoryId: 'study-gear',
    name: 'Laptop Backpack',
    price: 1299,
    quantity: '25 L',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=70&fit=crop',
  },
  {
    id: 'p10',
    categoryId: 'bottles',
    name: 'Steel Water Bottle',
    price: 349,
    quantity: '750 ml',
    image: 'https://images.unsplash.com/photo-1625708458528-802ec79b1ed8?w=400&q=70&fit=crop',
  },
  {
    id: 'p11',
    categoryId: 'bottles',
    name: 'Insulated Flask',
    price: 549,
    quantity: '500 ml',
    image: 'https://images.unsplash.com/photo-1616170919057-5946e5f0c9f6?w=400&q=70&fit=crop',
  },
  {
    id: 'p12',
    categoryId: 'bottles',
    name: 'Ceramic Coffee Mug',
    price: 199,
    quantity: '350 ml',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&q=70&fit=crop',
  },
  {
    id: 'p13',
    categoryId: 'room',
    name: 'LED Desk Lamp',
    price: 799,
    quantity: '1 lamp',
    image: 'https://images.unsplash.com/photo-1621447980929-6638614633c8?w=400&q=70&fit=crop',
  },
  {
    id: 'p14',
    categoryId: 'room',
    name: 'Warm Fairy Lights',
    price: 249,
    quantity: '5 m string',
    image: 'https://images.unsplash.com/photo-1513625047154-f390b1b0df20?w=400&q=70&fit=crop',
  },
];
