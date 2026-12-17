export const SITE_CONFIG = {
  brandName: "Macha's Coffee & Kitchen",
  phoneRaw: '918897705522',
  phoneHref: 'tel:+918897705522',
  phoneDisplay: '+91 88977 05522',
  whatsappNumber: '918897705522',
  instagramHandle: '@machasrestaurant',
  instagramUrl: 'https://instagram.com/machasrestaurant',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Macha%27s+Coffee+and+Kitchen+Saroornagar+Sagar+Ring+Road+Hyderabad',
  hoursShort: '11 AM – 11 PM',
  hoursFull: '11:00 AM – 11:00 PM',
  developerName: 'Trivyon Innovatives',
  developerWhatsAppUrl: `https://wa.me/919347196303?text=${encodeURIComponent(
    "Hi Trivyon Innovatives! I saw the Macha's Coffee & Kitchen website and would like to connect.",
  )}`,
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
