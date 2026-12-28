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
  title: "Macha's Coffee & Kitchen — Café near LB Nagar & Sagar Ring Road",
  description:
    'Open-air café & family restaurant beside Star Zudio, Sagar Ring Road near LB Nagar, Hyderabad. Filter coffee, biryani, mocktails & party venue. 11AM–11PM.',
  canonicalPath: '/',
};

export const ROUTE_SEO: Record<string, RouteSeoConfig> = {
  '/': DEFAULT_SEO,
  '/menu': {
    title: "Menu — Macha's Coffee & Kitchen | Biryani & Coffee, LB Nagar",
    description:
      "Explore Macha's Coffee & Kitchen menu near LB Nagar & Sagar Ring Road: filter coffee, cold brews, mocktails, biryanis, pastas, starters & brownies.",
    canonicalPath: '/menu',
  },
  '/booking': {
    title: "Party Venue, Events & Workspace near LB Nagar | Macha's Café",
    description:
      "Book Macha's Coffee & Kitchen on Sagar Ring Road near LB Nagar for birthday parties, family gatherings, corporate events & café workspace in Hyderabad.",
    canonicalPath: '/booking',
  },
  '/signatures': {
    title: "Signature Dishes & Mocktails | Macha's Coffee & Kitchen",
    description:
      "Try Macha's signature dishes near LB Nagar & Sagar Ring Road: Alfredo Pasta, Banglo Chicken Pockets, Special Biryani, Lychee Rose & Putharekula Ice Cream.",
    canonicalPath: '/signatures',
  },
  '/courtyard': {
    title: "Open-Air Courtyard Café near Sagar Ring Road | Macha's",
    description:
      "Relax in the open-air bamboo courtyard at Macha's Coffee & Kitchen beside Star Zudio, Sagar Ring Road, Saroornagar. Outdoor café dining in East Hyderabad.",
    canonicalPath: '/courtyard',
  },
  '/reviews': {
    title: "Guest Reviews (4.7★) | Macha's Coffee & Kitchen, LB Nagar",
    description:
      "Read 4.7-star guest reviews for Macha's Coffee & Kitchen near LB Nagar & Sagar Ring Road, Hyderabad — loved for coffee, biryani & open-air courtyard.",
    canonicalPath: '/reviews',
  },
  '/reels': {
    title: "Instagram Reels (@machasrestaurant) | Macha's Coffee & Kitchen",
    description:
      "Watch fresh pours, sizzling plates & courtyard evenings from @machasrestaurant — Macha's Coffee & Kitchen beside Star Zudio, Sagar Ring Road, Hyderabad.",
    canonicalPath: '/reels',
  },
  '/about': {
    title: "Our Story | Macha's Coffee & Kitchen, Saroornagar, Hyderabad",
    description:
      "Meet the story behind Macha's Coffee & Kitchen on Sagar Ring Road near LB Nagar — an open-air courtyard café & family kitchen built for slow evenings.",
    canonicalPath: '/about',
  },
  '/album': {
    title: "Kitchen Album & Gallery | Macha's Coffee & Kitchen, LB Nagar",
    description:
      "Browse the Kitchen Album at Macha's Coffee & Kitchen near LB Nagar & Sagar Ring Road — specialty coffees, Banglo Chicken Pockets, biryanis & courtyard.",
    canonicalPath: '/album',
  },
  '/visit': {
    title: "Visit & Contact | Macha's Coffee & Kitchen, Sagar Ring Road",
    description:
      "Directions, timings (11 AM – 11 PM), phone (+91 88977 05522) & WhatsApp for Macha's Coffee & Kitchen, beside Star Zudio, Sagar Ring Road, Hyderabad.",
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
