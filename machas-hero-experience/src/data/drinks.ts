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
    id: 'signature-coffee',
    name: "Macha's Signature Coffee",
    shortLabel: 'Signature Roast',
    backdropWord: 'COFFEE',
    price: 179,
    tag: 'House Favorite',
    description:
      'EXPLORE A REALM OF RICH AROMAS WITH OUR EXCLUSIVE COFFEE SELECTION. FRESHLY BREWED AT SAROORNAGAR TO DELIVER A TRULY EXCEPTIONAL EXPERIENCE.',
    image: '/assets/cup.png',
    imageScale: 1.06,
    imageOffsetY: -6,
    bgCenter: '#6E4E2E',
    bgEdge: '#3B2415',
    haloGlow: 'rgba(232, 188, 108, 0.42)',
    accentText: '#8F5A34',
    botanical: 'beans',
  },
  {
    id: 'iced-matcha',
    name: 'Ceremonial Iced Matcha',
    shortLabel: 'Ceremonial Matcha',
    backdropWord: 'MATCHA',
    price: 199,
    tag: 'Signature',
    description:
      'WHISKED CEREMONIAL-GRADE MATCHA SWIRLED OVER VELVETY CHILLED MILK. EARTHY, VIBRANT, AND CRAFTED FOR OPEN-AIR HYDERABAD EVENINGS.',
    image: '/assets/iced-matcha.png',
    imageScale: 0.95,
    imageOffsetY: 4,
    bgCenter: '#6E4E2E',
    bgEdge: '#3B2415',
    haloGlow: 'rgba(170, 194, 136, 0.34)',
    accentText: '#4A5D3B',
    botanical: 'spices',
  },
  {
    id: 'cold-brew',
    name: 'Single Estate Cold Brew',
    shortLabel: '16-Hr Cold Brew',
    backdropWord: 'COLD BREW',
    price: 169,
    tag: 'Slow Steeped',
    description:
      '16-HOUR SLOW-STEEPED SINGLE ESTATE ARABICA SERVED CRYSTAL CLEAR OVER HAND-CARVED ICE. SMOOTH, BOLD, AND EFFORTLESSLY REFRESHING.',
    image: '/assets/cold-brew.png',
    imageScale: 0.98,
    imageOffsetY: 12,
    bgCenter: '#6E4E2E',
    bgEdge: '#3B2415',
    haloGlow: 'rgba(216, 166, 104, 0.38)',
    accentText: '#6E3F1D',
    botanical: 'beans',
  },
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
];
