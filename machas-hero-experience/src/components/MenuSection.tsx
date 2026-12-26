import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { motion, PanInfo } from 'framer-motion';
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { DietType, MenuDish, FULL_MENU } from '../data/fullMenu';

interface BookPage {
  pageNumber: string;
  eyebrow: string;
  title: string;
  sections: {
    heading: string;
    items: MenuDish[];
  }[];
  photo?: { src: string; caption: string };
  isClosingPage?: boolean;
}

interface BookSpread {
  id: string;
  tabLabel: string;
  left: BookPage;
  right: BookPage;
}

const BOOK_SPREADS: BookSpread[] = [
  {
    id: 'soups-starters',
    tabLabel: 'Soups & Starters',
    left: {
      pageNumber: '02',
      eyebrow: 'Vegetarian',
      title: 'Veg Soups & Starters',
      sections: [
        {
          heading: 'Soups',
          items: [
            { name: 'Lemon Coriander', diet: 'veg' },
            { name: 'Hot & Sour', diet: 'veg' },
            { name: 'Clear Tomato', diet: 'veg' },
          ],
        },
        {
          heading: 'Starters',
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
          ],
        },
      ],
    },
    right: {
      pageNumber: '03',
      eyebrow: 'Non-Vegetarian',
      title: 'Non-Veg Soups & Starters',
      sections: [
        {
          heading: 'Soups',
          items: [
            { name: 'Chicken Coriander', diet: 'non-veg' },
            { name: 'Mutton Pepper', diet: 'non-veg', highlight: 'Chef Pick' },
            { name: 'Chicken Hot & Sour', diet: 'non-veg' },
          ],
        },
        {
          heading: 'Starters',
          items: [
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
  },
  {
    id: 'cheesas-pasta-bowls',
    tabLabel: 'Cheesas, Pasta & Bowls',
    left: {
      pageNumber: '04',
      eyebrow: 'Vegetarian',
      title: 'Veg Cheesas, Pasta & Bowls',
      sections: [
        {
          heading: 'Cheesas',
          items: [
            { name: 'Veg Loaded Cheese Burst', diet: 'veg', highlight: 'Popular' },
            { name: 'Peri Peri Paneer Cheesa', diet: 'veg' },
            { name: 'Farm Fresh Veg Cheesa', diet: 'veg' },
          ],
        },
        {
          heading: 'Pasta & Baked Plates',
          items: [
            { name: 'Alfredo Pasta (Veg / Non-Veg)', diet: 'both', highlight: 'House Favorite' },
            { name: 'Penne in Red Sauce Pasta (Veg / Non-Veg)', diet: 'both' },
            { name: 'Schezwan Cheese Pasta', diet: 'veg' },
            { name: 'Creamy Mushroom Pasta', diet: 'veg' },
            { name: 'Broccoli Cheese Pepper', diet: 'veg', highlight: 'Must Try' },
          ],
        },
        {
          heading: 'Rice Bowls',
          items: [
            { name: 'Paneer Tikka Rice Bowl', diet: 'veg' },
            { name: 'Mexican Veggies Rice Bowl', diet: 'veg' },
            { name: 'Schezwan Rice Bowl', diet: 'veg' },
          ],
        },
      ],
    },
    right: {
      pageNumber: '05',
      eyebrow: 'Non-Vegetarian',
      title: 'Non-Veg Cheesas & Bowls',
      photo: {
        src: '/assets/dishes/signatures/6_Schezwan_Chicken_Rice_Bowl.png',
        caption: 'Schezwan Chicken Rice Bowl',
      },
      sections: [
        {
          heading: 'Cheesas',
          items: [
            { name: 'Mexican Chicken Cheesa', diet: 'non-veg' },
            { name: 'Peri Peri Chicken Cheesa', diet: 'non-veg' },
            { name: 'Chilli Chicken Cheesa', diet: 'non-veg' },
          ],
        },
        {
          heading: 'Rice Bowls',
          items: [
            { name: 'Chilli Chicken Rice Bowl', diet: 'non-veg', highlight: 'The OG' },
            { name: 'Schezwan Chicken Rice Bowl', diet: 'non-veg' },
            { name: 'Fried Egg Kheema Rice Bowl', diet: 'non-veg' },
          ],
        },
      ],
    },
  },
  {
    id: 'curries-breads',
    tabLabel: 'Curries & Breads',
    left: {
      pageNumber: '06',
      eyebrow: 'Vegetarian',
      title: 'Veg Curries & Breads',
      sections: [
        {
          heading: 'Curries',
          items: [
            { name: 'Kadai Paneer', diet: 'veg' },
            { name: 'Tomato Kaju', diet: 'veg' },
            { name: 'Spicy Mixed Veg', diet: 'veg' },
            { name: 'Kothimeera Paneer', diet: 'veg' },
            { name: 'Veg Kolhapuri', diet: 'veg' },
          ],
        },
        {
          heading: 'Breads',
          items: [
            { name: 'Pulka (2 Pieces)', diet: 'veg' },
            { name: 'Chapathi (2 Pieces)', diet: 'veg' },
            { name: 'Butter Garlic Chapathi (2 Pieces)', diet: 'veg' },
            { name: 'Stuffed Aloo Chapathi (2 Pieces)', diet: 'veg' },
            { name: 'Kothimeera Chapathi (2 Pieces)', diet: 'veg' },
          ],
        },
      ],
    },
    right: {
      pageNumber: '07',
      eyebrow: 'Non-Vegetarian',
      title: 'Non-Veg Curries',
      photo: {
        src: '/assets/dishes/signatures/4_prawns.png',
        caption: 'Pepper Prawns Fry · Fresh From the Pass',
      },
      sections: [
        {
          heading: 'Homestyle & Coastal Curries',
          items: [
            { name: 'Kothimeera Chicken', diet: 'non-veg' },
            { name: 'Chitty Royyala Iguru', diet: 'non-veg', highlight: 'Signature' },
            { name: 'Butter Chicken', diet: 'non-veg', highlight: 'Classic' },
            { name: 'Hyderabadi Lal Chicken', diet: 'non-veg' },
            { name: 'Chettinad Chicken Curry', diet: 'non-veg' },
            { name: 'Egg Masala', diet: 'non-veg' },
            { name: 'Egg Bhurji', diet: 'non-veg' },
          ],
        },
      ],
    },
  },
  {
    id: 'biryanis-pulaos',
    tabLabel: 'Biryanis & Pulaos',
    left: {
      pageNumber: '08',
      eyebrow: 'Vegetarian',
      title: 'Veg Biryanis & Pulaos',
      sections: [
        {
          heading: 'Biryanis',
          items: [
            { name: 'Veg Dum Biryani', diet: 'veg' },
            { name: 'Paneer Fry Piece Biryani', diet: 'veg' },
            { name: 'Kaju Biryani', diet: 'veg' },
            { name: 'Kaju Paneer Biryani', diet: 'veg' },
            { name: 'Paneer Biryani', diet: 'veg' },
          ],
        },
        {
          heading: 'Pulaos',
          items: [
            { name: 'Pachi Mirchi Paneer Pulao', diet: 'veg' },
            { name: 'Schezwan Veg Pulao', diet: 'veg' },
            { name: 'Mixed Veg Pulao', diet: 'veg' },
            { name: 'Kaju Paneer Pulao', diet: 'veg' },
          ],
        },
      ],
    },
    right: {
      pageNumber: '09',
      eyebrow: 'Non-Vegetarian',
      title: 'Non-Veg Biryanis & Pulaos',
      sections: [
        {
          heading: 'Biryanis',
          items: [
            { name: 'Chicken Dum Biryani', diet: 'non-veg', highlight: 'Classic' },
            { name: 'Chicken Fry Piece Biryani', diet: 'non-veg' },
            { name: "Macha's Special Chicken Biryani", diet: 'non-veg', highlight: 'Signature' },
            { name: 'Mixed Meat Biryani', diet: 'non-veg' },
            { name: 'Egg Biryani (2 Fried Boiled Eggs)', diet: 'non-veg' },
          ],
        },
        {
          heading: 'Pulaos',
          items: [
            { name: 'Schezwan Chicken Pulao', diet: 'non-veg' },
            { name: 'Telangana Kodi Pulao', diet: 'non-veg', highlight: 'House Favorite' },
            { name: 'Prawns Pulao', diet: 'non-veg' },
            { name: 'Mixed Meat Pulao', diet: 'non-veg' },
            { name: 'Pottel Mamsam Pulao', diet: 'non-veg', highlight: 'Signature' },
          ],
        },
      ],
    },
  },
  {
    id: 'beverages-coffee',
    tabLabel: 'Coffee & Mocktails',
    left: {
      pageNumber: '10',
      eyebrow: 'From the Bar',
      title: 'Mocktails',
      sections: [
        {
          heading: 'Signature Mocktails',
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
            { name: 'Fresh Lemonade', diet: 'veg' },
            { name: 'Cranberry Orange Punch', diet: 'veg' },
          ],
        },
      ],
    },
    right: {
      pageNumber: '11',
      eyebrow: 'Slow Pours',
      title: 'Coffee & Clouds',
      sections: [
        {
          heading: 'Coffee',
          items: [
            { name: 'Filter Coffee', diet: 'veg', highlight: 'South Indian OG' },
            { name: 'Black Coffee', diet: 'veg' },
            { name: 'Mocha Coffee', diet: 'veg', highlight: 'House Favorite' },
            { name: 'Mocha Cold Coffee', diet: 'veg' },
            { name: 'Classic Cold Coffee', diet: 'veg' },
            { name: 'Brownie Cold Coffee', diet: 'veg' },
            { name: 'Classic Coffee Cloud', diet: 'veg' },
            { name: 'Pistachio Coffee Cloud', diet: 'veg', highlight: 'Signature' },
            { name: 'Strawberry Coffee Cloud', diet: 'veg' },
            { name: 'Cranberry Coffee Cloud', diet: 'veg' },
            { name: 'Orange Coffee Cloud', diet: 'veg' },
          ],
        },
      ],
    },
  },
  {
    id: 'tea-beverages',
    tabLabel: 'Tea & Beverages',
    left: {
      pageNumber: '12',
      eyebrow: 'Brewed & Warm',
      title: 'Tea & Hot Chocolates',
      sections: [
        {
          heading: 'Tea & Ice Teas',
          items: [
            { name: 'Ginger Tulsi Green Tea', diet: 'veg' },
            { name: 'Lemon Green Tea', diet: 'veg' },
            { name: 'Skin Glow Herbal Rose Tea', diet: 'veg' },
            { name: 'Magic Blue Tea', diet: 'veg', highlight: 'Signature' },
            { name: 'Lemon Ice Tea', diet: 'veg' },
            { name: 'Cranberry Ice Tea', diet: 'veg' },
            { name: 'Honey (Extra)', diet: 'veg' },
          ],
        },
        {
          heading: 'Hot Chocolates',
          items: [
            { name: 'Hot Chocolate', diet: 'veg' },
            { name: 'Pistachio Hot Chocolate', diet: 'veg', highlight: 'Signature' },
            { name: 'Brownie in Hot Chocolate', diet: 'veg', highlight: 'House Favorite' },
          ],
        },
      ],
    },
    right: {
      pageNumber: '13',
      eyebrow: 'Cool & Classic',
      title: 'Lassis & Refreshers',
      sections: [
        {
          heading: 'Lassis & Buttermilk',
          items: [
            { name: 'Buttermilk', diet: 'veg' },
            { name: 'Mango Lassi', diet: 'veg', highlight: 'Favorite' },
            { name: 'Lassi', diet: 'veg' },
            { name: 'Spl. Lassi', diet: 'veg' },
          ],
        },
        {
          heading: 'Coolers & Water',
          items: [
            { name: 'Water Bottle', diet: 'veg' },
            { name: 'Thumsup', diet: 'veg' },
            { name: 'Coke', diet: 'veg' },
            { name: 'Diet Coke Can', diet: 'veg' },
          ],
        },
      ],
    },
  },
  {
    id: 'desserts-closing',
    tabLabel: 'Desserts',
    left: {
      pageNumber: '14',
      eyebrow: 'Sweet Finishes',
      title: 'Signature Desserts',
      photo: {
        src: '/assets/dishes/signatures/10_Putharekula_Ice_Cream.png',
        caption: 'Putharekula Ice Cream · Local Classic',
      },
      sections: [
        {
          heading: 'Warm & Chilled Plates',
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
    right: {
      pageNumber: '15',
      eyebrow: 'Thank You',
      title: "Macha's Coffee & Kitchen",
      sections: [],
      isClosingPage: true,
    },
  },
];

const DietDot: React.FC<{ diet: DietType }> = ({ diet }) => {
  if (diet === 'both') {
    return (
      <span className="inline-flex shrink-0 items-center gap-0.5" title="Veg & Non-Veg">
        <span className="inline-flex h-3 w-3 items-center justify-center rounded-[2px] border border-[#1F7A3E]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1F7A3E]" />
        </span>
        <span className="inline-flex h-3 w-3 items-center justify-center rounded-[2px] border border-[#B3261E]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B3261E]" />
        </span>
      </span>
    );
  }
  const isVeg = diet === 'veg';
  return (
    <span
      title={isVeg ? 'Veg' : 'Non-Veg'}
      className={`inline-flex h-3 w-3 shrink-0 items-center justify-center rounded-[2px] border ${
        isVeg ? 'border-[#1F7A3E]' : 'border-[#B3261E]'
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${isVeg ? 'bg-[#1F7A3E]' : 'bg-[#B3261E]'}`} />
    </span>
  );
};

const PageSheet: React.FC<{ page: BookPage; side: 'left' | 'right' }> = ({ page, side }) => {
  if (page.isClosingPage) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-between bg-[#FAF6EE] px-6 py-6 text-center sm:px-8">
        <span className="font-mono-readout text-[9px] uppercase tracking-[0.22em] text-[#4A2E1B]/50">
          Saroornagar · Hyderabad
        </span>

        <div className="flex flex-col items-center">
          <h3 className="font-serif-accent text-2xl font-medium text-[#4A2E1B] sm:text-3xl">
            Every sip, unhurried.
          </h3>
          <p className="mt-2.5 max-w-xs text-xs leading-relaxed text-[#2C1B10]/70">
            Thank you for dining with us. Everything on these pages is cooked fresh to order in our
            open-air courtyard beside Star Zudio, Sagar Ring Road.
          </p>

          <div className="mt-6 flex w-full max-w-[240px] items-center justify-center overflow-hidden rounded-[4px] bg-[#EFE5D3]/85 px-6 py-5 ring-1 ring-[#4A2E1B]/14">
            <img
              src="/assets/logo.png"
              alt="Macha's Coffee & Kitchen"
              className="h-20 w-auto object-contain opacity-95 mix-blend-multiply sm:h-24"
            />
          </div>
        </div>

        <div className="flex w-full items-center justify-between border-t border-[#4A2E1B]/15 pt-2.5 font-mono-readout text-[9px] uppercase tracking-[0.18em] text-[#4A2E1B]/55">
          <span>Open 11 AM – 11 PM</span>
          <span>p. {page.pageNumber}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between overflow-hidden bg-[#FAF6EE] px-4 py-3 sm:px-8 sm:py-4.5">
      <div className="min-h-0 flex-1 overflow-y-auto no-scrollbar">
        {/* Running Page Header */}
        <div className="flex items-baseline justify-between border-b border-[#4A2E1B]/18 pb-1 sm:pb-1.5">
          <div className="min-w-0 pr-2">
            <p className="font-mono-readout text-[8.5px] font-semibold uppercase tracking-[0.2em] text-[#8F5A34] sm:text-[9px]">
              {page.eyebrow}
            </p>
            <h3 className="font-serif-accent mt-0.5 truncate text-lg font-semibold leading-tight text-[#2C1B10] sm:text-2xl">
              {page.title}
            </h3>
          </div>
          <span className="font-mono-readout shrink-0 text-[9.5px] font-medium tabular-nums text-[#4A2E1B]/50 sm:text-[10px]">
            p. {page.pageNumber}
          </span>
        </div>

        {/* Optional Editorial Inset Photo on lighter pages */}
        {page.photo && (
          <figure className="mt-2.5 overflow-hidden rounded-[4px] bg-gradient-to-b from-[#EFE5D3] to-[#E3D3B7] p-1.5 ring-1 ring-[#4A2E1B]/12">
            <img
              src={page.photo.src}
              alt={page.photo.caption}
              loading="lazy"
              decoding="async"
              className="mx-auto h-24 w-full object-contain drop-shadow-[0_10px_14px_rgba(44,27,16,0.2)] sm:h-28"
            />
            <figcaption className="font-mono-readout px-1 pt-1 text-center text-[9px] uppercase tracking-[0.16em] text-[#4A2E1B]/70">
              {page.photo.caption}
            </figcaption>
          </figure>
        )}

        {/* Dish Sections (Zero Prices) */}
        <div className="mt-2 space-y-2 sm:mt-2.5 sm:space-y-2.5">
          {page.sections.map((section) => (
            <div key={section.heading}>
              <h4 className="font-mono-readout border-b border-dashed border-[#4A2E1B]/18 pb-0.5 text-[8.5px] font-semibold uppercase tracking-[0.2em] text-[#8F5A34] sm:text-[9px]">
                {section.heading}
              </h4>
              <ul className="mt-0.5">
                {section.items.map((dish) => (
                  <li
                    key={`${section.heading}-${dish.name}`}
                    className="flex items-center justify-between gap-2 border-b border-[#4A2E1B]/8 py-[2.5px] last:border-b-0 sm:py-[4px]"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <DietDot diet={dish.diet} />
                      <span className="truncate text-[12px] font-semibold leading-tight text-[#2C1B10] sm:text-[13px]">
                        {dish.name}
                      </span>
                    </div>
                    {dish.highlight && (
                      <span className="font-serif-accent shrink-0 text-[10px] italic text-[#8F5A34] sm:text-[10.5px]">
                        {dish.highlight}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Page Footer */}
      <div
        className={`mt-2.5 flex shrink-0 items-center border-t border-[#4A2E1B]/12 pt-2 font-mono-readout text-[9px] uppercase tracking-[0.18em] text-[#4A2E1B]/45 ${
          side === 'left' ? 'justify-between' : 'justify-end'
        }`}
      >
        {side === 'left' && <span>Macha&apos;s Coffee &amp; Kitchen</span>}
        <span>p. {page.pageNumber}</span>
      </div>
    </div>
  );
};

interface FlipState {
  from: number;
  to: number;
  dir: 1 | -1;
}

interface MobileFlipState {
  from: number;
  to: number;
  dir: 1 | -1;
}

// Flattened 12-page sequence for crisp single-page mobile book flipping
const FLAT_PAGES: { spreadIndex: number; side: 'left' | 'right'; page: BookPage }[] =
  BOOK_SPREADS.flatMap((spread, spreadIndex) => [
    { spreadIndex, side: 'left' as const, page: spread.left },
    { spreadIndex, side: 'right' as const, page: spread.right },
  ]);

export const MenuSection: React.FC = () => {
  const [spreadIdx, setSpreadIdx] = useState(0);
  const [mobilePageIdx, setMobilePageIdx] = useState(0);
  const [mobileFlipping, setMobileFlipping] = useState<MobileFlipState | null>(null);
  const [isMobileBook, setIsMobileBook] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false,
  );
  const [flipping, setFlipping] = useState<FlipState | null>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onResize = () => setIsMobileBook(window.innerWidth < 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isBusy = Boolean(flipping || mobileFlipping);
  const trimmedQuery = query.trim().toLowerCase();
  const activeMobileIdx = mobileFlipping ? mobileFlipping.to : mobilePageIdx;
  const displaySpreadIdx = isMobileBook
    ? FLAT_PAGES[activeMobileIdx].spreadIndex
    : flipping
      ? flipping.to
      : spreadIdx;

  const canPrev = isMobileBook ? activeMobileIdx > 0 : displaySpreadIdx > 0;
  const canNext = isMobileBook
    ? activeMobileIdx < FLAT_PAGES.length - 1
    : displaySpreadIdx < BOOK_SPREADS.length - 1;

  const triggerMobileFlip = useCallback(
    (targetPage: number) => {
      const clamped = Math.max(0, Math.min(FLAT_PAGES.length - 1, targetPage));
      if (mobileFlipping || clamped === mobilePageIdx) return;
      setQuery('');
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        setMobilePageIdx(clamped);
        setSpreadIdx(FLAT_PAGES[clamped].spreadIndex);
        return;
      }
      setMobileFlipping({
        from: mobilePageIdx,
        to: clamped,
        dir: clamped > mobilePageIdx ? 1 : -1,
      });
    },
    [mobileFlipping, mobilePageIdx],
  );

  const triggerFlip = useCallback(
    (targetIdx: number) => {
      if (isMobileBook) {
        triggerMobileFlip(targetIdx * 2);
        return;
      }
      const clamped = Math.max(0, Math.min(BOOK_SPREADS.length - 1, targetIdx));
      if (flipping || clamped === spreadIdx) return;
      setQuery('');
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        setSpreadIdx(clamped);
        setMobilePageIdx(clamped * 2);
        return;
      }
      setFlipping({
        from: spreadIdx,
        to: clamped,
        dir: clamped > spreadIdx ? 1 : -1,
      });
    },
    [flipping, spreadIdx, isMobileBook, triggerMobileFlip],
  );

  const handleStep = (delta: -1 | 1) => {
    if (isMobileBook) {
      triggerMobileFlip(mobilePageIdx + delta);
    } else {
      triggerFlip(spreadIdx + delta);
    }
  };

  // Drag / swipe across the book to physically turn pages on both desktop and mobile
  const handleBookSwipe = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (trimmedQuery || isBusy) return;
    if (info.offset.x < -45 || info.velocity.x < -280) {
      handleStep(1);
    } else if (info.offset.x > 45 || info.velocity.x > 280) {
      handleStep(-1);
    }
  };

  // Search across all 100+ dishes
  const searchMatches = useMemo(() => {
    if (!trimmedQuery) return [];
    return FULL_MENU.map((cat) => ({
      category: cat,
      items: cat.groups.flatMap((g) =>
        g.items.filter(
          (dish) =>
            dish.name.toLowerCase().includes(trimmedQuery) ||
            g.title.toLowerCase().includes(trimmedQuery),
        ),
      ),
    })).filter((entry) => entry.items.length > 0);
  }, [trimmedQuery]);

  // Determine which static pages sit underneath during a real 3D hinged leaf flip
  const baseLeftPage = flipping
    ? flipping.dir === 1
      ? BOOK_SPREADS[flipping.from].left
      : BOOK_SPREADS[flipping.to].left
    : BOOK_SPREADS[spreadIdx].left;

  const baseRightPage = flipping
    ? flipping.dir === 1
      ? BOOK_SPREADS[flipping.to].right
      : BOOK_SPREADS[flipping.from].right
    : BOOK_SPREADS[spreadIdx].right;

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="bg-theme-sand flex min-h-[100svh] flex-col justify-center border-t border-[#8F5A34]/18 px-3 pb-3 pt-4 text-[#2C1B10] sm:px-8 sm:pb-4 sm:pt-14 lg:pb-4 lg:pt-14"
    >
      <div className="mx-auto flex w-full max-w-[1220px] flex-col">
        {/* -------- COMPACT TOP BOOK BAR: TITLE + SEARCH -------- */}
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end sm:gap-3">
          <div>
            <p className="font-mono-readout flex items-center gap-2 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#8F5A34] sm:text-[10px]">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#4A2E1B]" />
              {isMobileBook
                ? `Interactive Menu Book · Page ${FLAT_PAGES[activeMobileIdx].page.pageNumber} / 13`
                : `Interactive Menu Book · Spread 0${displaySpreadIdx + 1} / 0${BOOK_SPREADS.length}`}
            </p>
            <h2
              id="menu-heading"
              className="font-serif-accent mt-0.5 text-xl font-medium leading-tight tracking-[-0.02em] text-[#2C1B10] sm:text-3xl"
            >
              Macha&apos;s <em className="font-normal italic text-[#8F5A34]">Menu Book.</em>
            </h2>
          </div>

          <div className="relative w-full sm:w-56">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#4A2E1B]/50"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 100+ dishes..."
              aria-label="Search menu book"
              className="w-full rounded-full border border-[#4A2E1B]/18 bg-[#FAF6EE] py-1 pl-9 pr-8 text-xs font-medium text-[#2C1B10] outline-none transition placeholder:text-[#4A2E1B]/45 focus:border-[#4A2E1B] sm:py-1.5"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer p-0.5 text-[#4A2E1B]/55 hover:text-[#2C1B10]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* -------- CHAPTER BOOKMARK TABS -------- */}
        <div
          role="tablist"
          aria-label="Menu book chapters"
          className="no-scrollbar mt-2.5 flex flex-nowrap items-end gap-1 overflow-x-auto px-1 sm:mt-3"
        >
          {BOOK_SPREADS.map((sp, idx) => {
            const active = !trimmedQuery && idx === displaySpreadIdx;
            return (
              <button
                key={sp.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => triggerFlip(idx)}
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-t-lg border-x border-t px-3 py-1.5 text-[10.5px] font-bold tracking-wide transition sm:px-3.5 sm:py-2 sm:text-[11px] ${
                  active
                    ? 'border-[#4A2E1B] bg-[#4A2E1B] text-[#FAF3E6]'
                    : 'border-[#8F5A34]/22 bg-[#EFE2C6]/85 text-[#4A2E1B]/85 hover:bg-[#FAF3E6] hover:text-[#2C1B10]'
                }`}
              >
                <span className="font-mono-readout mr-1.5 text-[9px] opacity-75">
                  0{idx + 1}
                </span>
                {sp.tabLabel}
              </button>
            );
          })}
        </div>

        {/* -------- FIXED-SIZE OPEN 2-PAGE MENU BOOK (Coffee Brown Binding + Soft Cream Pages) -------- */}
        <div className="relative w-full rounded-b-xl rounded-tr-xl bg-[#4A2E1B] p-1.5 shadow-[0_26px_52px_-18px_rgba(44,27,16,0.42)] sm:p-2">
          {trimmedQuery ? (
            <div className="h-[calc(100svh-220px)] min-h-[360px] max-h-[520px] overflow-y-auto rounded-lg bg-[#FAF6EE] p-5 sm:h-[calc(100svh-235px)] sm:min-h-[400px] sm:max-h-[540px] sm:p-8">
              <div className="mb-5 flex items-baseline justify-between border-b border-[#4A2E1B]/16 pb-3">
                <p className="font-mono-readout text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F5A34]">
                  Matches for &ldquo;{query.trim()}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="cursor-pointer text-xs font-semibold text-[#4A2E1B]/70 underline underline-offset-4 hover:text-[#2C1B10]"
                >
                  Back to Menu Book
                </button>
              </div>

              {searchMatches.length === 0 ? (
                <p className="py-16 text-center font-serif-accent text-xl italic text-[#4A2E1B]/65">
                  No dishes found matching &ldquo;{query.trim()}&rdquo;.
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {searchMatches.map(({ category, items }) => (
                    <div key={category.id}>
                      <h4 className="font-mono-readout border-b border-dashed border-[#4A2E1B]/18 pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F5A34]">
                        {category.roman}. {category.label}
                      </h4>
                      <ul className="mt-1">
                        {items.map((dish) => (
                          <li
                            key={`${category.id}-${dish.name}`}
                            className="flex items-center justify-between gap-2 border-b border-[#4A2E1B]/8 py-1.5"
                          >
                            <span className="flex items-center gap-2 text-[13px] font-semibold text-[#2C1B10]">
                              <DietDot diet={dish.diet} />
                              {dish.name}
                            </span>
                            {dish.highlight && (
                              <span className="font-serif-accent text-[11px] italic text-[#8F5A34]">
                                {dish.highlight}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <motion.div
              onPanEnd={handleBookSwipe}
              className="relative h-[calc(100svh-220px)] min-h-[360px] max-h-[520px] w-full select-none overflow-hidden rounded-lg bg-[#FAF6EE] sm:h-[calc(100svh-235px)] sm:min-h-[400px] sm:max-h-[540px]"
            >
              {isMobileBook ? (
                /* -------- MOBILE: RAZOR-SHARP 2D RESTING PAGE + TEMPORARY 3D FLIP OVERLAY -------- */
                <div className="relative h-full w-full">
                  {/* Resting underlying page — ZERO 3D transform so text stays 100% pixel-sharp */}
                  <PageSheet
                    page={
                      mobileFlipping
                        ? mobileFlipping.dir === 1
                          ? FLAT_PAGES[mobileFlipping.to].page
                          : FLAT_PAGES[mobileFlipping.from].page
                        : FLAT_PAGES[mobilePageIdx].page
                    }
                    side={
                      mobileFlipping
                        ? mobileFlipping.dir === 1
                          ? FLAT_PAGES[mobileFlipping.to].side
                          : FLAT_PAGES[mobileFlipping.from].side
                        : FLAT_PAGES[mobilePageIdx].side
                    }
                  />

                  {/* Subtle left spine binding shadow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 z-20 w-5"
                    style={{
                      background:
                        'linear-gradient(90deg, rgba(24,21,18,0.12) 0%, rgba(24,21,18,0.03) 60%, rgba(24,21,18,0) 100%)',
                    }}
                  />

                  {/* Temporary 3D perspective leaf — mounted ONLY during the 0.45s turn */}
                  {mobileFlipping && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-30 [perspective:1600px]"
                    >
                      <motion.div
                        key={`m-${mobileFlipping.from}-${mobileFlipping.to}`}
                        initial={{ rotateY: mobileFlipping.dir === 1 ? 0 : -105 }}
                        animate={{ rotateY: mobileFlipping.dir === 1 ? -105 : 0 }}
                        transition={{ duration: 0.45, ease: [0.645, 0.045, 0.355, 1] }}
                        onAnimationComplete={() => {
                          setMobilePageIdx(mobileFlipping.to);
                          setSpreadIdx(FLAT_PAGES[mobileFlipping.to].spreadIndex);
                          setMobileFlipping(null);
                        }}
                        style={{
                          transformOrigin: 'left center',
                          transformStyle: 'preserve-3d',
                          backfaceVisibility: 'hidden',
                        }}
                        className="h-full w-full shadow-[8px_0_28px_rgba(24,21,18,0.22)]"
                      >
                        <PageSheet
                          page={
                            mobileFlipping.dir === 1
                              ? FLAT_PAGES[mobileFlipping.from].page
                              : FLAT_PAGES[mobileFlipping.to].page
                          }
                          side={
                            mobileFlipping.dir === 1
                              ? FLAT_PAGES[mobileFlipping.from].side
                              : FLAT_PAGES[mobileFlipping.to].side
                          }
                        />
                      </motion.div>
                    </div>
                  )}
                </div>
              ) : (
                /* -------- DESKTOP: RAZOR-SHARP 2D RESTING SPREAD + TEMPORARY 3D CENTER-SPINE LEAF -------- */
                <>
                  <div className="grid h-full w-full grid-cols-[minmax(0,1fr)_minmax(0,1fr)] divide-x divide-[#181512]/12">
                    <div className="h-full w-full">
                      <PageSheet page={baseLeftPage} side="left" />
                    </div>
                    <div className="h-full w-full">
                      <PageSheet page={baseRightPage} side="right" />
                    </div>
                  </div>

                  {/* Center Book Spine Crease Shadow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-12 -translate-x-1/2"
                    style={{
                      background:
                        'linear-gradient(90deg, rgba(24,21,18,0) 0%, rgba(24,21,18,0.06) 44%, rgba(24,21,18,0.16) 50%, rgba(24,21,18,0.05) 56%, rgba(24,21,18,0) 100%)',
                    }}
                  />

                  {/* Temporary 3D perspective stage — mounted ONLY while turning so resting pages never rasterize/blur */}
                  {flipping && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-30 [perspective:2200px]"
                    >
                      <motion.div
                        key={`${flipping.from}-${flipping.to}-${flipping.dir}`}
                        initial={{ rotateY: 0 }}
                        animate={{ rotateY: flipping.dir === 1 ? -180 : 180 }}
                        transition={{ duration: 0.68, ease: [0.645, 0.045, 0.355, 1] }}
                        onAnimationComplete={() => {
                          setSpreadIdx(flipping.to);
                          setMobilePageIdx(flipping.to * 2);
                          setFlipping(null);
                        }}
                        style={{
                          transformStyle: 'preserve-3d',
                          transformOrigin: flipping.dir === 1 ? 'left center' : 'right center',
                        }}
                        className={`absolute inset-y-0 w-1/2 ${
                          flipping.dir === 1 ? 'left-1/2' : 'left-0'
                        }`}
                      >
                        {/* FRONT FACE of the turning leaf (outgoing page) */}
                        <div
                          style={{ backfaceVisibility: 'hidden' }}
                          className="absolute inset-0 overflow-hidden shadow-[0_10px_30px_rgba(24,21,18,0.22)]"
                        >
                          <PageSheet
                            page={
                              flipping.dir === 1
                                ? BOOK_SPREADS[flipping.from].right
                                : BOOK_SPREADS[flipping.from].left
                            }
                            side={flipping.dir === 1 ? 'right' : 'left'}
                          />
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 0.22, 0.08] }}
                            transition={{ duration: 0.68 }}
                            className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#181512]/30 via-transparent to-transparent"
                          />
                        </div>

                        {/* BACK FACE of the turning leaf (incoming opposite page) */}
                        <div
                          style={{
                            backfaceVisibility: 'hidden',
                            transform: 'rotateY(180deg)',
                          }}
                          className="absolute inset-0 overflow-hidden shadow-[0_10px_30px_rgba(24,21,18,0.22)]"
                        >
                          <PageSheet
                            page={
                              flipping.dir === 1
                                ? BOOK_SPREADS[flipping.to].left
                                : BOOK_SPREADS[flipping.to].right
                            }
                            side={flipping.dir === 1 ? 'left' : 'right'}
                          />
                          <motion.div
                            initial={{ opacity: 0.24 }}
                            animate={{ opacity: [0.24, 0.14, 0] }}
                            transition={{ duration: 0.68 }}
                            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#181512]/25 via-transparent to-transparent"
                          />
                        </div>
                      </motion.div>
                    </div>
                  )}
                </>
              )}

              {/* INTERACTIVE CLICKABLE CORNER DOG-EARS (Works on both Mobile & Desktop!) */}
              {canPrev && !isBusy && (
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  aria-label="Turn to previous page"
                  className="group absolute bottom-0 left-0 z-20 h-14 w-14 cursor-pointer overflow-hidden sm:h-16 sm:w-16"
                >
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-0 w-0 border-b-[24px] border-r-[24px] border-b-[#EAE3D5] border-r-transparent shadow-[3px_-3px_8px_rgba(24,21,18,0.14)] transition-all duration-300 group-hover:border-b-[42px] group-hover:border-r-[42px] sm:border-b-[28px] sm:border-r-[28px]"
                  />
                </button>
              )}

              {canNext && !isBusy && (
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  aria-label="Turn to next page"
                  className="group absolute bottom-0 right-0 z-20 h-14 w-14 cursor-pointer overflow-hidden sm:h-16 sm:w-16"
                >
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 h-0 w-0 border-b-[24px] border-l-[24px] border-b-[#EAE3D5] border-l-transparent shadow-[-3px_-3px_8px_rgba(24,21,18,0.14)] transition-all duration-300 group-hover:border-b-[42px] group-hover:border-l-[42px] sm:border-b-[28px] sm:border-l-[28px]"
                  />
                </button>
              )}
            </motion.div>
          )}
        </div>

        {/* -------- BOTTOM PAGE-TURN CONTROLS -------- */}
        <div className="mt-2.5 flex items-center justify-between gap-2 sm:mt-3 sm:gap-4">
          <button
            type="button"
            disabled={!canPrev || isBusy}
            onClick={() => handleStep(-1)}
            className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-full border border-[#4A2E1B]/20 bg-[#FAF6EE] px-3.5 py-1 text-[11px] font-bold tracking-wide text-[#4A2E1B] transition hover:border-[#4A2E1B] hover:bg-white disabled:cursor-not-allowed disabled:opacity-35 sm:min-h-[38px] sm:gap-1.5 sm:px-4 sm:py-1.5 sm:text-xs"
          >
            <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            {isMobileBook ? 'Prev Page' : 'Previous Spread'}
          </button>

          <p className="font-mono-readout hidden text-[10px] uppercase tracking-[0.15em] text-[#4A2E1B]/55 sm:block">
            {isMobileBook ? 'Swipe or tap corner' : 'Drag page or click corner to turn'}
          </p>

          <button
            type="button"
            disabled={!canNext || isBusy}
            onClick={() => handleStep(1)}
            className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-full bg-[#4A2E1B] px-4 py-1 text-[11px] font-bold tracking-wide text-[#FAF6EE] shadow-sm transition hover:bg-[#362012] disabled:cursor-not-allowed disabled:opacity-35 sm:min-h-[38px] sm:gap-1.5 sm:px-5 sm:py-1.5 sm:text-xs"
          >
            {isMobileBook ? 'Next Page' : 'Next Spread'}
            <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
