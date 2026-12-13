export type MenuCategory = 'coffee' | 'kitchen' | 'sweet';

export interface MenuItem {
  id: string;
  name: string;
  desc: string;
  price: number;
  category: MenuCategory;
  image: string;
  tag?: string;
  studioBg?: string;
}

export interface CourtyardSpot {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  span?: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  when: string;
  stars: number;
  text: string;
  tag: string;
}

export const MENU_ITEMS: MenuItem[] = [
  // Coffee Bar
  {
    id: 'signature-mocha',
    name: 'Signature Mocha Coffee',
    desc: 'Rich dark cocoa swirled into fresh double-shot espresso microfoam.',
    price: 179,
    category: 'coffee',
    image: '/assets/dishes/mocha.jpg',
    tag: 'House Favorite',
  },
  {
    id: 'house-filter-coffee',
    name: "Macha's House Coffee",
    desc: 'Classic South Indian high-pour filter coffee pulled frothy in brass davara.',
    price: 159,
    category: 'coffee',
    image: '/assets/dishes/machas-coffee.jpg',
    tag: 'South Indian OG',
  },
  {
    id: 'watermelon-fizz',
    name: 'Watermelon Lychee Fizz',
    desc: 'Pressed chilled watermelon muddled with floral lychee, garden mint, and lime.',
    price: 169,
    category: 'coffee',
    image: '/assets/dishes/watermelon-fizz.jpg',
    tag: 'Signature',
  },
  {
    id: 'slow-cold-brew',
    name: 'Single Estate Cold Brew',
    desc: '16-hour slow-steeped single estate arabica poured clear over hand-cut ice.',
    price: 169,
    category: 'coffee',
    image: '/assets/cold-brew.png',
    studioBg: 'radial-gradient(ellipse at 50% 45%, #A6603C 0%, #5E2D16 100%)',
  },
  {
    id: 'ceremonial-matcha',
    name: 'Ceremonial Iced Matcha',
    desc: 'Whisked ceremonial-grade matcha layered over chilled velvety milk.',
    price: 199,
    category: 'coffee',
    image: '/assets/iced-matcha.png',
    tag: 'Signature',
    studioBg: 'radial-gradient(ellipse at 50% 45%, #78A862 0%, #3F6A34 100%)',
  },

  // Kitchen
  {
    id: 'european-ravioli',
    name: 'Handcrafted European Ravioli',
    desc: 'Artisan stuffed pasta parcels finished with tomato reduction and ruby pomegranate.',
    price: 299,
    category: 'kitchen',
    image: '/assets/dishes/ravioli.jpg',
    tag: "Chef's Craft",
  },
  {
    id: 'french-ballotine',
    name: 'Classic French Ballotine',
    desc: 'Deboned, rolled, gently poached and golden-seared over herb cream velouté.',
    price: 349,
    category: 'kitchen',
    image: '/assets/dishes/ballotine.jpg',
    tag: "Chef's Craft",
  },
  {
    id: 'broccoli-cheese-pepper',
    name: 'Broccoli Cheese Pepper',
    desc: 'Fresh florets folded into rich aged cheddar cream with cracked black pepper.',
    price: 229,
    category: 'kitchen',
    image: '/assets/dishes/broccoli.jpg',
    tag: 'Must Try',
  },
  {
    id: 'alfredo-veg-pasta',
    name: 'Alfredo Veg Pasta',
    desc: 'Creamy parmesan penne with olives, sweet peppers, and butter-toasted garlic bread.',
    price: 249,
    category: 'kitchen',
    image: '/assets/dishes/alfredo.jpg',
    tag: 'House Favorite',
  },
  {
    id: 'smoky-grilled-paneer',
    name: 'Smoky Grilled Paneer',
    desc: 'Spice-marinated cottage cheese char-grilled over open flame with house glaze.',
    price: 259,
    category: 'kitchen',
    image: '/assets/dishes/grilled-paneer.jpg',
    tag: 'Veg Favorite',
  },
  {
    id: 'chilli-chicken-bowl',
    name: 'Chilli Chicken Rice Bowl',
    desc: 'Fragrant wok-tossed fried rice paired with saucy Indo-Chinese chilli chicken.',
    price: 269,
    category: 'kitchen',
    image: '/assets/dishes/chilli-chicken.jpg',
    tag: 'The OG',
  },

  // Sweet Finishes
  {
    id: 'chocolate-brownie',
    name: 'Chocolate with Brownie',
    desc: 'Warm molten dark chocolate poured over crisp-edged, deeply fudgy house brownie.',
    price: 189,
    category: 'sweet',
    image: '/assets/dishes/brownie.jpg',
    tag: 'House Favorite',
  },
  {
    id: 'creamy-mango-dessert',
    name: 'Creamy Mango Dessert',
    desc: 'Fresh diced golden mango layered with chilled whipped cream and crushed pistachios.',
    price: 179,
    category: 'sweet',
    image: '/assets/dishes/mango-mocktails.jpg',
    tag: 'Seasonal',
  },
];

export const COURTYARD_SPOTS: CourtyardSpot[] = [
  {
    id: 'pergolas',
    title: 'Bamboo Pergolas',
    subtitle: 'Open-Air Evening Glow',
    image: '/assets/dishes/courtyard-pergola.jpg',
  },
  {
    id: 'palm-courtyard',
    title: 'Palm Courtyard',
    subtitle: 'Breezy Al-Fresco Tables',
    image: '/assets/dishes/courtyard-real.jpg',
  },
  {
    id: 'starlit-entrance',
    title: 'Starlit Entrance',
    subtitle: 'Beside Star Zudio',
    image: '/assets/dishes/courtyard-stairs.jpg',
  },
  {
    id: 'indoor-lounge',
    title: 'Indoor Lounge',
    subtitle: 'Calm Sunlit Corner',
    image: '/assets/dishes/courtyard-lounge.jpg',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    name: 'Shyam Slv',
    role: 'Local Guide · 477 reviews',
    when: '2 months ago',
    stars: 5,
    tag: 'Food 5/5 · Service 5/5',
    text: "Macha's Coffee and Kitchen offers a consistently excellent dining experience that balances quality and comfort. The coffee is rich and well-brewed, and the kitchen delivers hearty, flavorful dishes that highlight fresh ingredients and thoughtful preparation.",
  },
  {
    id: 'r2',
    name: 'G Saketh Kumar Goud',
    role: 'Google Review · Dine in',
    when: '4 months ago',
    stars: 5,
    tag: 'Dinner',
    text: "Really enjoyed the food at Macha's. It's more than just a cafe. They've got a solid menu and everything we ordered tasted fresh and authentic. Perfect place to grab a proper meal.",
  },
  {
    id: 'r3',
    name: 'P. Samatha',
    role: 'Google Review · Dine in',
    when: '4 months ago',
    stars: 5,
    tag: 'Atmosphere 5/5',
    text: "Food has excellent taste, very pleasant ambience and servicing is very well fine. Miss Anitha from service dept was so warm with every customer — felt like family. Birthday celebration space is also available. Thanks to Macha's Cafe & team!",
  },
  {
    id: 'r4',
    name: 'Hima Bindu',
    role: 'Local Guide · 145 reviews',
    when: 'a week ago',
    stars: 5,
    tag: 'Dinner · Quiet Seating',
    text: 'Superb taste, really good ambience, and comfortable seating. Yummy food — everything we tried was 5/5 across food, service, and atmosphere.',
  },
  {
    id: 'r5',
    name: 'Sathwik Goud',
    role: 'Local Guide · 9 reviews',
    when: '7 months ago',
    stars: 5,
    tag: 'Food 5/5 · Atmosphere 5/5',
    text: 'Excellent food and ambience, great and kind people out there! Keep making awesome food.',
  },
  {
    id: 'r6',
    name: 'Durga Abhinaya Karthik Kantamani',
    role: 'Local Guide · 98 reviews',
    when: '5 months ago',
    stars: 5,
    tag: 'Dine in · 5/5',
    text: 'Nice ambience and the food is also really good — rated 5/5 for food, service, and atmosphere.',
  },
];
