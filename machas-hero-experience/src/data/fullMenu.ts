export type DietType = 'veg' | 'non-veg' | 'both';

export interface MenuDish {
  name: string;
  diet: DietType;
  highlight?: string;
}

export interface MenuSubGroup {
  title: string;
  items: MenuDish[];
}

export interface MenuCategoryGroup {
  id: string;
  label: string;
  roman: string;
  tagline: string;
  groups: MenuSubGroup[];
  featuredPhotos?: { src: string; caption: string }[];
}

export const FULL_MENU: MenuCategoryGroup[] = [
  {
    id: 'soups-starters',
    label: 'Soups & Starters',
    roman: 'I',
    tagline: 'Warm broths, crispy small plates, and fiery Telugu & Pan-Asian starters.',
    featuredPhotos: [
      { src: '/assets/dishes/signatures/3_Paneer_Velluli_Karam.png', caption: 'Paneer Velluli Karam' },
      { src: '/assets/dishes/signatures/4_prawns.png', caption: 'Pepper Prawns Fry' },
    ],
    groups: [
      {
        title: 'Soups',
        items: [
          { name: 'Lemon Coriander', diet: 'veg' },
          { name: 'Hot & Sour', diet: 'veg' },
          { name: 'Clear Tomato', diet: 'veg' },
          { name: 'Chicken Coriander', diet: 'non-veg' },
          { name: 'Mutton Pepper', diet: 'non-veg', highlight: 'Chef Pick' },
          { name: 'Chicken Hot & Sour', diet: 'non-veg' },
        ],
      },
      {
        title: 'Starters',
        items: [
          { name: 'Cheesy Garlic Bread', diet: 'veg' },
          { name: 'Paneer Majestic', diet: 'veg' },
          { name: 'Hara Bhara Kabab', diet: 'veg' },
          { name: 'Thai Basil Chilli Paneer', diet: 'veg' },
          { name: 'Smoky Grilled Paneer', diet: 'veg', highlight: 'House Favorite' },
          { name: 'Guntur Chilli Paneer', diet: 'veg' },
          { name: 'Paneer Velluli Karam', diet: 'veg' },
          { name: 'Pachimirchi Paneer Vepudu', diet: 'veg' },
          { name: 'Honey Chilli Lotus Stem', diet: 'veg', highlight: 'Must Try' },
          { name: 'Butter Garlic Mushroom', diet: 'veg' },
          { name: 'Crispy Fried Chicken', diet: 'non-veg' },
          { name: 'Chicken Lollipops', diet: 'non-veg' },
          { name: 'Chicken Popcorn', diet: 'non-veg' },
          { name: 'Chicken Velluli Karam', diet: 'non-veg' },
          { name: 'Chitty Royyala Vepudu', diet: 'non-veg', highlight: 'Signature' },
          { name: 'Mutton Ghee Roast', diet: 'non-veg', highlight: 'Chef Pick' },
          { name: 'Chicken Majestic', diet: 'non-veg' },
          { name: 'Pepper Prawns Fry', diet: 'non-veg' },
          { name: 'Thai Basil Chilli Chicken', diet: 'non-veg' },
          { name: 'Butter Garlic Chicken', diet: 'non-veg' },
          { name: 'Banglo Chicken Pockets', diet: 'non-veg', highlight: 'Signature' },
        ],
      },
    ],
  },
  {
    id: 'cheesas-pasta-bowls',
    label: 'Cheesas, Pasta & Bowls',
    roman: 'II',
    tagline: 'Loaded cheesy bakes, creamy European pastas, and high-flame rice bowls.',
    featuredPhotos: [
      { src: '/assets/dishes/signatures/1_alfredo_pasta.png', caption: 'Alfredo Pasta' },
      { src: '/assets/dishes/signatures/6_Schezwan_Chicken_Rice_Bowl.png', caption: 'Schezwan Chicken Rice Bowl' },
    ],
    groups: [
      {
        title: 'Cheesas',
        items: [
          { name: 'Veg Loaded Cheese Burst', diet: 'veg', highlight: 'Popular' },
          { name: 'Peri Peri Paneer Cheesa', diet: 'veg' },
          { name: 'Farm Fresh Veg Cheesa', diet: 'veg' },
          { name: 'Mexican Chicken Cheesa', diet: 'non-veg' },
          { name: 'Peri Peri Chicken Cheesa', diet: 'non-veg' },
          { name: 'Chilli Chicken Cheesa', diet: 'non-veg' },
        ],
      },
      {
        title: 'Pasta & Baked Plates',
        items: [
          { name: 'Alfredo Pasta (Veg / Non-Veg)', diet: 'both', highlight: 'House Favorite' },
          { name: 'Penne in Red Sauce Pasta (Veg / Non-Veg)', diet: 'both' },
          { name: 'Schezwan Cheese Pasta', diet: 'veg' },
          { name: 'Creamy Mushroom Pasta', diet: 'veg' },
          { name: 'Broccoli Cheese Pepper', diet: 'veg', highlight: 'Must Try' },
        ],
      },
      {
        title: 'Rice Bowls',
        items: [
          { name: 'Paneer Tikka Rice Bowl', diet: 'veg' },
          { name: 'Mexican Veggies Rice Bowl', diet: 'veg' },
          { name: 'Schezwan Rice Bowl', diet: 'veg' },
          { name: 'Chilli Chicken Rice Bowl', diet: 'non-veg', highlight: 'The OG' },
          { name: 'Schezwan Chicken Rice Bowl', diet: 'non-veg' },
          { name: 'Fried Egg Kheema Rice Bowl', diet: 'non-veg' },
        ],
      },
    ],
  },
  {
    id: 'biryani-pulao-rice',
    label: 'Biryanis, Pulaos & Rice',
    roman: 'III',
    tagline: 'Slow-cooked Hyderabadi dum biryanis, Telangana pulaos, and comforting rice staples.',
    featuredPhotos: [
      { src: '/assets/dishes/signatures/7_mixed_meet_biryani.png', caption: 'Mixed Meat Biryani' },
      { src: '/assets/dishes/signatures/8_kaju panneer.jpeg', caption: 'Kaju Paneer Biryani' },
    ],
    groups: [
      {
        title: 'Biryanis',
        items: [
          { name: 'Paneer Biryani', diet: 'veg' },
          { name: 'Kaju Biryani', diet: 'veg' },
          { name: 'Mixed Veg Biryani', diet: 'veg' },
          { name: 'Kaju Paneer Biryani', diet: 'veg' },
          { name: 'Paneer Fry Piece Biryani', diet: 'veg' },
          { name: 'Chicken Dum Biryani', diet: 'non-veg', highlight: 'Classic' },
          { name: 'Chicken Fry Piece Biryani', diet: 'non-veg' },
          { name: "Macha's Special Chicken Biryani", diet: 'non-veg', highlight: 'Signature' },
          { name: 'Mixed Meat Biryani', diet: 'non-veg' },
          { name: 'Egg Biryani (2 Fried Boiled Eggs)', diet: 'non-veg' },
        ],
      },
      {
        title: 'Pulaos',
        items: [
          { name: 'Pachi Mirchi Paneer Pulao', diet: 'veg' },
          { name: 'Schezwan Veg Pulao', diet: 'veg' },
          { name: 'Mixed Veg Pulao', diet: 'veg' },
          { name: 'Kaju Paneer Pulao', diet: 'veg' },
          { name: 'Schezwan Chicken Pulao', diet: 'non-veg' },
          { name: 'Telangana Kodi Pulao', diet: 'non-veg', highlight: 'House Favorite' },
          { name: 'Prawns Pulao', diet: 'non-veg' },
          { name: 'Mixed Meat Pulao', diet: 'non-veg' },
          { name: 'Pottel Mamsam Pulao', diet: 'non-veg', highlight: 'Signature' },
        ],
      },
      {
        title: 'Comfort Rice',
        items: [
          { name: 'Biryani Rice', diet: 'veg' },
          { name: 'Ghee Rasam Rice', diet: 'veg', highlight: 'Comfort' },
          { name: 'Bagara Rice', diet: 'veg' },
          { name: 'Curd Rice', diet: 'veg' },
        ],
      },
    ],
  },
  {
    id: 'curries-breads',
    label: 'Curries & Breads',
    roman: 'IV',
    tagline: 'Rich homestyle gravies, Hyderabadi & Chettinad classics, and warm griddled breads.',
    featuredPhotos: [
      { src: '/assets/cafe/16-family.jpg', caption: 'Courtyard Dining' },
      { src: '/assets/cafe/4-corporate.jpg', caption: 'Warm Evenings' },
    ],
    groups: [
      {
        title: 'Curries',
        items: [
          { name: 'Kadai Paneer', diet: 'veg' },
          { name: 'Tomato Kaju', diet: 'veg' },
          { name: 'Spicy Mixed Veg', diet: 'veg' },
          { name: 'Kothimeera Paneer', diet: 'veg' },
          { name: 'Veg Kolhapuri', diet: 'veg' },
          { name: 'Kothimeera Chicken', diet: 'non-veg' },
          { name: 'Chitty Royyala Iguru', diet: 'non-veg', highlight: 'Signature' },
          { name: 'Butter Chicken', diet: 'non-veg', highlight: 'Classic' },
          { name: 'Hyderabadi Lal Chicken', diet: 'non-veg' },
          { name: 'Chettinad Chicken Curry', diet: 'non-veg' },
          { name: 'Egg Masala', diet: 'non-veg' },
          { name: 'Egg Bhurji', diet: 'non-veg' },
        ],
      },
      {
        title: 'Breads & Add-Ons',
        items: [
          { name: 'Pulka (2 Pieces)', diet: 'veg' },
          { name: 'Chapathi (2 Pieces)', diet: 'veg' },
          { name: 'Butter Garlic Chapathi (2 Pieces)', diet: 'veg' },
          { name: 'Stuffed Aloo Chapathi (2 Pieces)', diet: 'veg' },
          { name: 'Kothimeera Chapathi (2 Pieces)', diet: 'veg' },
          { name: 'Onion Salad', diet: 'veg' },
          { name: 'Raita', diet: 'veg' },
          { name: 'Honey', diet: 'veg' },
        ],
      },
    ],
  },
  {
    id: 'coffee-tea',
    label: 'Coffee & Tea',
    roman: 'V',
    tagline: 'South Indian brass-davara pours, signature cloud coffees, and soothing herbal infusions.',
    featuredPhotos: [
      { src: '/assets/dishes/mocha.jpg', caption: 'Mocha Coffee' },
      { src: '/assets/dishes/machas-coffee.jpg', caption: 'Filter Coffee' },
    ],
    groups: [
      {
        title: 'Coffee',
        items: [
          { name: 'Filter Coffee', diet: 'veg', highlight: 'South Indian OG' },
          { name: 'Black Coffee', diet: 'veg' },
          { name: 'Mocha Coffee', diet: 'veg', highlight: 'House Favorite' },
          { name: 'Mocha Cold Coffee', diet: 'veg' },
          { name: 'Classic Cold Coffee', diet: 'veg' },
          { name: 'Brownie Cold Coffee', diet: 'veg' },
          { name: 'Oreo Cold Coffee', diet: 'veg' },
          { name: 'Biscoff Cold Coffee', diet: 'veg' },
          { name: 'Ocean Coffee Cloud', diet: 'veg', highlight: 'Signature' },
          { name: 'Classic Coffee Cloud', diet: 'veg' },
          { name: 'Nutella Cold Coffee', diet: 'veg' },
          { name: 'Pistachio Coffee Cloud', diet: 'veg', highlight: 'Signature' },
          { name: 'Strawberry Coffee Cloud', diet: 'veg' },
        ],
      },
      {
        title: 'Tea',
        items: [
          { name: 'Ginger Tulsi Green Tea', diet: 'veg' },
          { name: 'Lemon Green Tea', diet: 'veg' },
          { name: 'Skin Glow Herbal Rose Tea', diet: 'veg' },
          { name: 'Magic Blue Tea', diet: 'veg', highlight: 'Signature' },
        ],
      },
    ],
  },
  {
    id: 'mocktails-beverages',
    label: 'Mocktails & Beverages',
    roman: 'VI',
    tagline: 'Freshly muddled courtyard coolers, rich hot chocolates, and thick lassis.',
    featuredPhotos: [
      { src: '/assets/dishes/watermelon-fizz.jpg', caption: 'Watermelon Lychee Fizz' },
    ],
    groups: [
      {
        title: 'Mocktails',
        items: [
          { name: 'Watermelon Lychee Fizz', diet: 'veg', highlight: 'Signature' },
          { name: 'Virgin Blueberry', diet: 'veg' },
          { name: 'Green Apple Mint Sprinkler', diet: 'veg' },
          { name: 'Virgin Pina Colada', diet: 'veg' },
          { name: 'Blue Lagoon', diet: 'veg' },
          { name: 'Summer Rose', diet: 'veg' },
          { name: 'Virgin Mojito', diet: 'veg' },
          { name: 'Lychee Rose Bliss', diet: 'veg' },
          { name: 'Sunrise Delight', diet: 'veg' },
          { name: 'Orange Iced Tea', diet: 'veg' },
          { name: 'Fresh Lemonade', diet: 'veg' },
        ],
      },
      {
        title: 'Chocolates & Beverages',
        items: [
          { name: 'Hot Chocolate', diet: 'veg' },
          { name: 'Pistachio Hot Chocolate', diet: 'veg', highlight: 'Signature' },
          { name: 'Brownie in Hot Chocolate', diet: 'veg', highlight: 'House Favorite' },
          { name: 'Buttermilk', diet: 'veg' },
          { name: 'Mango Lassi', diet: 'veg' },
          { name: 'Lassi', diet: 'veg' },
          { name: 'Special Lassi', diet: 'veg' },
          { name: 'Water Bottle', diet: 'veg' },
          { name: 'Thums Up', diet: 'veg' },
          { name: 'Coke', diet: 'veg' },
          { name: 'Diet Coke Can', diet: 'veg' },
        ],
      },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    roman: 'VII',
    tagline: 'Molten brownies, pistachio kunafas, French toast, and nostalgic sweet finishes.',
    featuredPhotos: [
      { src: '/assets/dishes/signatures/10_Putharekula_Ice_Cream.png', caption: 'Putharekula Ice Cream' },
      { src: '/assets/dishes/signatures/9_three_flavour_icecream.png', caption: 'Triple Flavor Scoops' },
    ],
    groups: [
      {
        title: 'Desserts',
        items: [
          { name: 'Putharekula Ice Cream (2 Nos)', diet: 'veg', highlight: 'Local Classic' },
          { name: 'Classic Ice Cream (Scoop)', diet: 'veg' },
          { name: 'Kunafa Brownie', diet: 'veg', highlight: 'Signature' },
          { name: 'Brownie with Ice Cream', diet: 'veg' },
          { name: 'Sizzling Brownie', diet: 'veg' },
          { name: 'Triple Flavor Scoops', diet: 'veg' },
          { name: 'Classic Tres Leches', diet: 'veg' },
          { name: 'Biscoff French Toast', diet: 'veg', highlight: 'Must Try' },
          { name: 'Coffee Meets Ice Cream', diet: 'veg' },
          { name: 'Pistachio Royal Kunafa', diet: 'veg', highlight: 'Signature' },
        ],
      },
    ],
  },
];
