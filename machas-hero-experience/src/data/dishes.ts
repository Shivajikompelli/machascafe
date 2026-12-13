export interface DishStory {
  id: string;
  number: string;
  name: string;
  tag: string;
  course: string;
  price: number;
  image: string;
  alt: string;
  story: string;
  note: string;
}

export const DISH_ALBUM: DishStory[] = [
  {
    id: 'european-ravioli',
    number: '01',
    name: 'Handcrafted European Ravioli',
    tag: "Chef's Craft",
    course: 'ARTISAN PASTA',
    price: 299,
    image: '/assets/dishes/ravioli.jpg',
    alt: 'Handcrafted European ravioli parcels plated with tomato reduction and pomegranate seeds',
    story:
      'Rolled and sealed by hand each morning, our pasta parcels rest in a slow-simmered roasted tomato reduction and finish with bright ruby pomegranate for a crisp European contrast.',
    note: 'Served hot · Fresh herb finish',
  },
  {
    id: 'french-ballotine',
    number: '02',
    name: 'Classic French Ballotine',
    tag: "Chef's Craft",
    course: 'SIGNATURE MAIN',
    price: 349,
    image: '/assets/dishes/ballotine.jpg',
    alt: 'Sliced classic French ballotine seared golden over herb cream velouté',
    story:
      'Deboned, rolled tight with aromatics, gently poached until tender, and golden-seared to order over velvety herb cream velouté — classic French technique in an open-air Hyderabad courtyard.',
    note: 'Slow poached · Herb velouté',
  },
  {
    id: 'broccoli-cheese-pepper',
    number: '03',
    name: 'Broccoli Cheese Pepper',
    tag: 'Must Try',
    course: 'COMFORT BOWL',
    price: 229,
    image: '/assets/dishes/broccoli.jpg',
    alt: 'Tender broccoli florets coated in aged cheddar cream with cracked black pepper',
    story:
      'Blanched green florets folded into rich aged cheddar cream and finished with freshly cracked Tellicherry black pepper. The quiet vegetarian favourite regulars order before anything else.',
    note: 'Vegetarian · Cracked black pepper',
  },
  {
    id: 'alfredo-veg-pasta',
    number: '04',
    name: 'Alfredo Veg Pasta',
    tag: 'House Favorite',
    course: 'KITCHEN CLASSIC',
    price: 249,
    image: '/assets/dishes/alfredo.jpg',
    alt: 'Creamy parmesan Alfredo penne pasta with olives, peppers, and toasted garlic bread',
    story:
      'Silky parmesan cream clinging to al-dente penne with briny olives, sweet bell peppers, and crisp butter-toasted garlic bread — built for long, unhurried evening conversations.',
    note: 'Vegetarian · Garlic bread on the side',
  },
  {
    id: 'smoky-grilled-paneer',
    number: '05',
    name: 'Smoky Grilled Paneer',
    tag: 'Veg Favorite',
    course: 'FROM THE GRILL',
    price: 259,
    image: '/assets/dishes/grilled-paneer.jpg',
    alt: 'Char-grilled spice-marinated paneer brushed with smoky house glaze',
    story:
      'Thick-cut cottage cheese steeped in warm house spices, char-kissed over open flame, and glazed just before it leaves the pass. Smoky edges, soft center.',
    note: 'Open-flame char · House glaze',
  },
  {
    id: 'chilli-chicken-bowl',
    number: '06',
    name: 'Chilli Chicken Rice Bowl',
    tag: 'The OG',
    course: 'INDO-CHINESE FUSION',
    price: 269,
    image: '/assets/dishes/chilli-chicken.jpg',
    alt: 'Wok-tossed fried rice bowl topped with saucy Indo-Chinese chilli chicken',
    story:
      'The original Macha’s legend from day one — fragrant wok-tossed fried rice paired with glossy, high-flame Indo-Chinese chilli chicken that hits comfort and spice in equal measure.',
    note: 'High-flame wok · Macha’s original',
  },
  {
    id: 'watermelon-lychee-fizz',
    number: '07',
    name: 'Watermelon Lychee Fizz',
    tag: 'Signature Pour',
    course: 'COURTYARD COOLER',
    price: 169,
    image: '/assets/dishes/watermelon-fizz.jpg',
    alt: 'Chilled ruby watermelon lychee fizz mocktail garnished with fresh mint and lime',
    story:
      'Pressed chilled watermelon muddled with floral lychee, crushed garden mint, and a bright squeeze of lime — poured tall for breezy evenings under the bamboo pergolas.',
    note: 'Freshly muddled · Zero syrup',
  },
  {
    id: 'chocolate-brownie',
    number: '08',
    name: 'Chocolate with Brownie',
    tag: 'House Favorite',
    course: 'SWEET FINISH',
    price: 189,
    image: '/assets/dishes/brownie.jpg',
    alt: 'Warm fudgy dark chocolate brownie drenched in molten cocoa sauce',
    story:
      'Warm molten dark chocolate poured over a crisp-edged, deeply fudgy house brownie. Every spoonful melts slow — best shared across the table after dinner.',
    note: 'Served warm · Dark cocoa pour',
  },
];
