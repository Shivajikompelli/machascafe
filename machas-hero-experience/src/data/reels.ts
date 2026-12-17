export interface ReelItem {
  id: string;
  title: string;
  caption: string;
  category: 'Coffee Bar' | 'Kitchen' | 'Dessert' | 'Courtyard';
  video: string;
  poster: string;
  dishName: string;
  price: number;
  baseLikes: number;
  duration: string;
}

import { SITE_CONFIG } from './siteConfig';

export const MACHAS_INSTAGRAM_HANDLE = SITE_CONFIG.instagramHandle;
export const MACHAS_INSTAGRAM_URL = SITE_CONFIG.instagramUrl;

export const TOP_REELS: ReelItem[] = [
  {
    id: 'mocha',
    title: 'Signature Mocha Coffee',
    caption: 'Velvety dark cocoa swirled into fresh espresso microfoam.',
    category: 'Coffee Bar',
    video: '/assets/reels/mocha.mp4',
    poster: '/assets/posters/mocha.jpg',
    dishName: 'Signature Mocha Coffee',
    price: 179,
    baseLikes: 428,
    duration: '0:18',
  },
  {
    id: 'grilled-paneer',
    title: 'Smoky Grilled Paneer',
    caption: 'Char-kissed cottage cheese glazed fresh off the grill.',
    category: 'Kitchen',
    video: '/assets/reels/grilled-paneer.mp4',
    poster: '/assets/posters/grilled-paneer.jpg',
    dishName: 'Smoky Grilled Paneer',
    price: 259,
    baseLikes: 512,
    duration: '0:22',
  },
  {
    id: 'alfredo-pasta',
    title: 'Alfredo Veg Pasta',
    caption: 'Creamy parmesan penne served hot with toasted garlic bread.',
    category: 'Kitchen',
    video: '/assets/reels/alfredo-pasta.mp4',
    poster: '/assets/posters/alfredo-pasta.jpg',
    dishName: 'Alfredo Veg Pasta',
    price: 249,
    baseLikes: 389,
    duration: '0:20',
  },
  {
    id: 'chilli-chicken-bowl',
    title: 'Chilli Chicken Rice Bowl',
    caption: "Macha's OG Indo-Chinese fusion bowl — wok-tossed & saucy.",
    category: 'Kitchen',
    video: '/assets/reels/chilli-chicken-bowl.mp4',
    poster: '/assets/posters/chilli-chicken-bowl.jpg',
    dishName: 'Chilli Chicken Rice Bowl',
    price: 269,
    baseLikes: 604,
    duration: '0:24',
  },
  {
    id: 'brownie',
    title: 'Chocolate with Brownie',
    caption: 'Warm molten chocolate poured over crisp-edged dark fudge.',
    category: 'Dessert',
    video: '/assets/reels/brownie.mp4',
    poster: '/assets/posters/brownie.jpg',
    dishName: 'Chocolate with Brownie',
    price: 189,
    baseLikes: 476,
    duration: '0:16',
  },
  {
    id: 'must-try',
    title: 'Must-Try Courtyard Tour',
    caption: 'Breezy bamboo pergolas, evening lights & our top picks.',
    category: 'Courtyard',
    video: '/assets/reels/must-try.mp4',
    poster: '/assets/posters/must-try.jpg',
    dishName: 'Must-Try Platter',
    price: 229,
    baseLikes: 541,
    duration: '0:25',
  },
];
