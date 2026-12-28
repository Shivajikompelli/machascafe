import { useEffect } from 'react';

const SITE_ORIGIN = 'https://www.machascoffeeandkitchen.in';
const DEFAULT_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1';
const SHARE_IMAGE_URL = `${SITE_ORIGIN}/assets/open_sitting-og.jpg`;

export interface RouteSeoConfig {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  canonicalPath: string;
  robots?: string;
}

const DEFAULT_SEO: RouteSeoConfig = {
  title:
    "Macha's Coffee & Kitchen — Best Café & Restaurant near LB Nagar, Sagar Ring Road, Hyderabad",
  description:
    "Macha's Coffee & Kitchen — Top-rated open-air café & family restaurant near LB Nagar and Sagar Ring Road (beside Star Zudio, Saroornagar, Hyderabad). Enjoy filter coffee, mocktails, biryanis, European plates, party venue, corporate events & workspace daily 11 AM – 11 PM.",
  ogTitle:
    "Macha's Coffee & Kitchen — Best Café & Restaurant near LB Nagar & Sagar Ring Road",
  ogDescription:
    'Open-air courtyard café & family restaurant beside Star Zudio, Sagar Ring Road near LB Nagar, Hyderabad. Signature coffees, biryanis, European plates, party venue & workspace. Open daily 11 AM – 11 PM.',
  canonicalPath: '/',
};

export const ROUTE_SEO: Record<string, RouteSeoConfig> = {
  '/': DEFAULT_SEO,
  '/menu': {
    title:
      "Macha's Coffee & Kitchen Menu — Biryani, Coffee, Mocktails & Desserts near Sagar Ring Road",
    description:
      "Explore the full menu at Macha's Coffee & Kitchen near LB Nagar & Sagar Ring Road, Hyderabad — brass davara filter coffee, cold brews, mocktails, Hyderabadi biryanis, European pastas, Indo-Chinese starters & sizzling brownies.",
    canonicalPath: '/menu',
  },
  '/booking': {
    title:
      "Party Venue, Family Gatherings, Corporate Events & Workspace near LB Nagar | Macha's Coffee & Kitchen",
    description:
      "Book Macha's Coffee & Kitchen beside Star Zudio, Sagar Ring Road near LB Nagar for birthday parties, family gatherings, corporate team lunches, and laptop-friendly café workspace in Hyderabad. Instant WhatsApp enquiry.",
    canonicalPath: '/booking',
  },
  '/signatures': {
    title:
      "Signature Dishes & Mocktails near LB Nagar | Macha's Coffee & Kitchen, Sagar Ring Road",
    description:
      "Discover Macha's Coffee & Kitchen signature dishes and craft mocktails near LB Nagar & Sagar Ring Road — Alfredo Pasta, Banglo Chicken Pockets, Macha's Special Chicken Biryani, Lychee Rose Bliss & Putharekula Ice Cream.",
    canonicalPath: '/signatures',
  },
  '/courtyard': {
    title:
      "Open-Air Bamboo Courtyard Café near Sagar Ring Road & LB Nagar | Macha's Coffee & Kitchen",
    description:
      "Step inside the open-air bamboo courtyard at Macha's Coffee & Kitchen beside Star Zudio, Sagar Ring Road, Saroornagar. Outdoor seating, warm evening lights, specialty coffee, and relaxed family dining in East Hyderabad.",
    canonicalPath: '/courtyard',
  },
  '/reviews': {
    title:
      "Guest Reviews (4.7★) — Macha's Coffee & Kitchen, Saroornagar & LB Nagar, Hyderabad",
    description:
      "Read 4.7-star guest reviews for Macha's Coffee & Kitchen near LB Nagar and Sagar Ring Road, Hyderabad. Loved for filter coffee, biryani, open-air courtyard ambience, family dinners, and friendly service.",
    canonicalPath: '/reviews',
  },
  '/reels': {
    title:
      "Instagram Reels (@machasrestaurant) — Macha's Coffee & Kitchen, Hyderabad",
    description:
      "Watch fresh pours, sizzling plates, and courtyard evenings from @machasrestaurant — Macha's Coffee & Kitchen beside Star Zudio, Sagar Ring Road, near LB Nagar, Hyderabad.",
    canonicalPath: '/reels',
  },
  '/about': {
    title:
      "Our Story — Macha's Coffee & Kitchen, Saroornagar & LB Nagar, Hyderabad",
    description:
      "Meet the story behind Macha's Coffee & Kitchen on Sagar Ring Road near LB Nagar, Hyderabad — an open-air courtyard café & family kitchen built for slow filter coffee, hearty biryanis, parties, and workdays.",
    canonicalPath: '/about',
  },
  '/album': {
    title:
      "Kitchen Album & Food Gallery — Macha's Coffee & Kitchen, Sagar Ring Road, Hyderabad",
    description:
      "Browse the Kitchen Album at Macha's Coffee & Kitchen near LB Nagar & Sagar Ring Road — specialty coffees, Banglo Chicken Pockets, Putharekula Ice Cream, biryanis, and courtyard snapshots.",
    canonicalPath: '/album',
  },
  '/visit': {
    title:
      "Visit & Contact — Macha's Coffee & Kitchen, Beside Star Zudio, Sagar Ring Road, LB Nagar",
    description:
      "Find directions, opening hours (11 AM – 11 PM daily), phone (+91 88977 05522), and WhatsApp enquiry for Macha's Coffee & Kitchen, Flat No. 4-91/1, Altaf Nagar, Beside Star Zudio, Sagar Ring Road, Saroornagar, Hyderabad 500079.",
    canonicalPath: '/visit',
  },
  '/pay': {
    title: "Review & Pay — Macha's Coffee & Kitchen",
    description:
      "Share a quick review and pay your table bill via UPI at Macha's Coffee & Kitchen, Sagar Ring Road, Hyderabad.",
    canonicalPath: '/pay',
    robots: 'noindex, nofollow',
  },
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function useRouteSeo(pathname: string) {
  useEffect(() => {
    const normalized =
      pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
    const seo = ROUTE_SEO[normalized] ?? DEFAULT_SEO;
    const canonicalUrl = `${SITE_ORIGIN}${seo.canonicalPath}`;
    const ogTitle = seo.ogTitle ?? seo.title;
    const ogDescription = seo.ogDescription ?? seo.description;

    document.title = seo.title;
    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'robots', seo.robots ?? DEFAULT_ROBOTS);
    upsertCanonical(canonicalUrl);

    upsertMeta('property', 'og:title', ogTitle);
    upsertMeta('property', 'og:description', ogDescription);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', SHARE_IMAGE_URL);

    upsertMeta('name', 'twitter:title', ogTitle);
    upsertMeta('name', 'twitter:description', ogDescription);
    upsertMeta('name', 'twitter:image', SHARE_IMAGE_URL);
  }, [pathname]);
}
