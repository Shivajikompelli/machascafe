export interface DrinkItem {
  id: string;
  name: string;
  shortLabel: string;
  backdropWord: string;
  price: number;
  tag: string;
  description: string;
  image: string;
  /** Scale tweak so every cutout fills the hero stage with balanced visual weight */
  imageScale: number;
  /** Vertical offset tweak in px so cups sit evenly on the curved arc */
  imageOffsetY: number;
  /** Primary hero radial gradient stops */
  bgCenter: string;
  bgEdge: string;
  /** Subtle per-drink ambient aura behind the center cup on the unified espresso stage */
  haloGlow: string;
  /** Drink title accent color on warm cream #FAF6EE */
  accentText: string;
  botanical: 'beans' | 'spices' | 'both';
}

export const MACHAS_WHATSAPP = '918897705522';

export const DRINKS: DrinkItem[] = [
  {
    id: 'filter-kaapi',
    name: 'Brass Davara Filter Kaapi',
    shortLabel: 'Brass Kaapi',
    backdropWord: 'KAAPI',
    price: 159,
    tag: 'South Indian OG',
    description:
      'CLASSIC SOUTH INDIAN HIGH-POUR FILTER KAAPI SERVED FROTHY IN HAMMERED BRASS DAVARA. WARM, AROMATIC COMFORT IN EVERY SINGLE SIP.',
    image: '/assets/kaapi-brass.png',
    imageScale: 0.88,
    imageOffsetY: 18,
    bgCenter: '#6E4E2E',
    bgEdge: '#3B2415',
    haloGlow: 'rgba(230, 180, 104, 0.42)',
    accentText: '#844624',
    botanical: 'both',
  },
  {
    id: 'lychee-rose-bliss',
    name: 'Lychee Rose Bliss',
    shortLabel: 'Lychee Rose',
    backdropWord: 'ROSE BLISS',
    price: 169,
    tag: 'Signature Mocktail',
    description:
      'FLORAL ROSE NECTAR AND CHILLED LYCHEE POURED OVER CRUSHED ICE WITH FRESH GARDEN MINT. CRISP, FRAGRANT, AND CRAFTED FOR OPEN-AIR HYDERABAD EVENINGS.',
    image: '/assets/dishes/mocktails/lychee_rose.png',
    imageScale: 0.96,
    imageOffsetY: 4,
    bgCenter: '#6E4E2E',
    bgEdge: '#3B2415',
    haloGlow: 'rgba(232, 134, 162, 0.36)',
    accentText: '#9E2A4B',
    botanical: 'spices',
  },
  {
    id: 'coffee-meets-ice-cream',
    name: 'Coffee Meets Ice Cream',
    shortLabel: 'Coffee & Ice Cream',
    backdropWord: 'ICE CREAM',
    price: 189,
    tag: 'Indulgent Favorite',
    description:
      'CHILLED ROASTED COFFEE SWIRLED WITH RICH DARK CHOCOLATE, CREAMY ICE CREAM, AND A WHIPPED CROWN. DECADENT, VELVETY, AND MADE FOR SLOW EVENINGS.',
    image: '/assets/dishes/coffee/coffee_meets_icecream.png',
    imageScale: 1.02,
    imageOffsetY: 6,
    bgCenter: '#6E4E2E',
    bgEdge: '#3B2415',
    haloGlow: 'rgba(216, 166, 104, 0.38)',
    accentText: '#6E3F1D',
    botanical: 'beans',
  },
  {
    id: 'smoky-grilled-paneer',
    name: 'Smoky Grilled Paneer',
    shortLabel: 'Grilled Paneer',
    backdropWord: 'PANEER',
    price: 259,
    tag: 'House Favorite',
    description:
      'SPICE-MARINATED COTTAGE CHEESE CHAR-GRILLED TO SMOKY PERFECTION AND SERVED WITH HOUSE DIP. BOLD, FLAME-KISSED, AND A SAROORNAGAR FAVORITE.',
    image: '/assets/dishes/Smoky_Grilled_Paneer.png',
    imageScale: 1.04,
    imageOffsetY: 2,
    bgCenter: '#6E4E2E',
    bgEdge: '#3B2415',
    haloGlow: 'rgba(235, 138, 68, 0.36)',
    accentText: '#9E3E14',
    botanical: 'spices',
  },
  {
    id: 'brownie-ice-cream',
    name: 'Brownie with Ice Cream',
    shortLabel: 'Fudge Brownie',
    backdropWord: 'BROWNIE',
    price: 189,
    tag: 'Sweet Favorite',
    description:
      'WARM FUDGY DARK CHOCOLATE BROWNIE CROWNED WITH CREAMY VANILLA ICE CREAM AND GLOSSY HOT FUDGE DRIZZLE. PURE COURTYARD INDULGENCE.',
    image: '/assets/dishes/desserts/brownie-hero.png',
    imageScale: 1.04,
    imageOffsetY: 8,
    bgCenter: '#6E4E2E',
    bgEdge: '#3B2415',
    haloGlow: 'rgba(232, 188, 108, 0.42)',
    accentText: '#5C3018',
    botanical: 'both',
  },
  {
    id: 'machas-special-biryani',
    name: "Macha's Special Chicken Biryani",
    shortLabel: 'Special Biryani',
    backdropWord: 'BIRYANI',
    price: 289,
    tag: 'House Signature',
    description:
      'SLOW-COOKED HYDERABADI DUM BIRYANI LAYERED WITH SAFFRON BASMATI, TENDER SPICED CHICKEN, CRISPY ONIONS, AND GARDEN MINT. ROYAL FLAVOR IN EVERY SPOON.',
    image: '/assets/dishes/machas_spcl_biryani.png',
    imageScale: 1.08,
    imageOffsetY: 16,
    bgCenter: '#6E4E2E',
    bgEdge: '#3B2415',
    haloGlow: 'rgba(236, 174, 84, 0.42)',
    accentText: '#8E4A16',
    botanical: 'spices',
  },
  {
    id: 'mocha-cold-coffee',
    name: 'Mocha Cold Coffee',
    shortLabel: 'Iced Mocha',
    backdropWord: 'ICED MOCHA',
    price: 149,
    tag: 'Coffee Bar Favorite',
    description:
      'VELVETY DARK COCOA SWIRLED INTO CHILLED ESPRESSO AND CREAMY MILK OVER CRYSTAL ICE. RICH, SMOOTH, AND BUILT FOR WARM HYDERABAD EVENINGS.',
    image: '/assets/dishes/coffee/Iced_mocha_coffee.png',
    imageScale: 1.2,
    imageOffsetY: -105,
    bgCenter: '#6E4E2E',
    bgEdge: '#3B2415',
    haloGlow: 'rgba(218, 162, 98, 0.4)',
    accentText: '#6B3A1B',
    botanical: 'beans',
  },
];
