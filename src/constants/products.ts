export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  rating: number;
  reviewsCount: string;
  category: string;
  tag?: string;
  expressDelivery?: string;
  gallery: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'aura-stride',
    name: 'Aura-Stride Velocity X',
    price: 189.00,
    description: 'Experience the pinnacle of footwear engineering. The Aura-Stride Velocity X features responsive foam technology and breathable mesh overlays, designed for those who demand both performance and high-street style.',
    image: 'sneaker_main.jpg',
    rating: 4.9,
    reviewsCount: '2k+',
    category: 'Fashion',
    tag: 'Limited Edition',
    expressDelivery: 'Today, by 6:00 PM',
    gallery: [
      'sneaker_main.jpg',
      'sneaker_sole.jpg',
      'sneaker_side.jpg',
      'sneaker_back.jpg',
      'sneaker_lifestyle.jpg'
    ]
  },
  {
    id: 'leather-tote',
    name: 'Artisan Leather Tote',
    price: 290.00,
    description: 'A high-end designer handbag made of buttery cognac-colored leather, placed on a minimalist marble pedestal. The scene is bathed in soft, warm afternoon sunlight, creating elegant long shadows. The overall aesthetic is ultra-premium, focusing on the texture and craftsmanship of the leather.',
    image: 'tote.jpg',
    rating: 4.9,
    reviewsCount: '124 reviews',
    category: 'Fashion',
    tag: 'Top Pick',
    expressDelivery: 'Tomorrow, by 12:00 PM',
    gallery: ['tote.jpg']
  },
  {
    id: 'vibe-pro',
    name: 'Vibe Pro Wireless',
    price: 199.00,
    description: 'Modern wireless headphones in a sleek matte charcoal finish. The image captures the high-tech, minimalist design with crisp details on the earcups and headband. Subtle reflections and premium materials highlight the luxurious nature of the electronics.',
    image: 'headphones.jpg',
    rating: 4.8,
    reviewsCount: '840 reviews',
    category: 'Electronics',
    tag: 'Trending',
    expressDelivery: 'Today, by 8:00 PM',
    gallery: ['headphones.jpg']
  },
  {
    id: 'lumiere-elixir',
    name: 'Lumiere Elixir',
    price: 85.00,
    description: 'A luxurious skincare bottle with a frosted glass finish and gold metallic accents. The bottle is placed next to a single white orchid petal on a reflective surface. The lighting is ethereal and high-key, emphasizing purity, quality, and clinical elegance.',
    image: 'elixir.jpg',
    rating: 5.0,
    reviewsCount: '92 reviews',
    category: 'Beauty',
    tag: 'Must-Have',
    expressDelivery: 'Tomorrow, by 2:00 PM',
    gallery: ['elixir.jpg']
  },
  {
    id: 'midnight-candle',
    name: 'Midnight Ember Candle',
    price: 42.00,
    description: 'A minimalist, high-fidelity obsidian-black ceramic candle with a textured surface. Features a signature scent and 400g of natural premium soy wax.',
    image: 'candle.jpg',
    rating: 4.7,
    reviewsCount: '150 reviews',
    category: 'Home',
    tag: 'Cozy',
    expressDelivery: 'Today, by 9:00 PM',
    gallery: ['candle.jpg']
  },
  {
    id: 'cashmere-throw',
    name: 'Cloud-Knit Cashmere Throw',
    price: 128.00,
    description: 'A soft, cream-colored knitted cashmere throw blanket folded neatly on a minimalist wooden chair. High-whitespace, luxury retail aesthetic with soft, natural morning sunlight.',
    image: 'blanket.jpg',
    rating: 4.9,
    reviewsCount: '310 reviews',
    category: 'Home',
    tag: 'Premium Cozy',
    expressDelivery: 'Tomorrow, by 10:00 AM',
    gallery: ['blanket.jpg']
  },
  {
    id: 'urban-backpack',
    name: 'Elite Urban Backpack',
    price: 120.00,
    description: 'A luxury leather backpack in charcoal black, displayed on a marble pedestal. The lighting is cold and professional, highlighting the premium grain of the leather.',
    image: 'backpack.jpg',
    rating: 4.8,
    reviewsCount: '1.2k reviews',
    category: 'Fashion',
    tag: 'Perfect Pair',
    expressDelivery: 'Today, by 6:00 PM',
    gallery: ['backpack.jpg']
  },
  {
    id: 'socks',
    name: 'Performance Socks',
    price: 15.00,
    description: 'Minimalist design of designer athletic socks in white with a single orange stripe, presented against a clean aesthetic background.',
    image: 'socks.jpg',
    rating: 4.5,
    reviewsCount: '45 reviews',
    category: 'Fashion',
    tag: 'Essentials',
    expressDelivery: 'Today, by 6:00 PM',
    gallery: ['socks.jpg']
  },
  {
    id: 'care-kit',
    name: 'Ultimate Care Kit',
    price: 29.00,
    description: 'Premium sneaker cleaning kit with specialized brushes and clear solutions, organized neatly on a wooden surface.',
    image: 'care-kit.jpg',
    rating: 4.9,
    reviewsCount: '280 reviews',
    category: 'Fashion',
    tag: 'Accessories',
    expressDelivery: 'Today, by 6:00 PM',
    gallery: ['care-kit.jpg']
  },
  {
    id: 'wallet',
    name: 'Sleek Leather Wallet',
    price: 79.00,
    description: 'A sleek, minimalist leather wallet in a deep tan finish, displayed elegantly on a white marble surface. Emphasizes smooth leather grain and precision stitching.',
    image: 'wallet.jpg',
    rating: 4.8,
    reviewsCount: '190 reviews',
    category: 'Fashion',
    tag: 'Essentials',
    expressDelivery: 'Today, by 6:00 PM',
    gallery: ['wallet.jpg']
  }
];

export const CATEGORIES = ['All', 'Food', 'Fashion', 'Electronics', 'Beauty', 'Home'];
