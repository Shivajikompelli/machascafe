export interface CourtyardSpot {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  span?: string;
  objectPosition?: string;
  mood?: string;
  note?: string;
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

export const COURTYARD_SPOTS: CourtyardSpot[] = [
  {
    id: 'pergolas',
    title: 'Bamboo Pergolas',
    subtitle: 'Woven pendant lamps & warm evening string lights',
    image: '/assets/cafe/15.jpeg',
    objectPosition: '50% 66%',
    mood: 'After Dusk',
  },
  {
    id: 'sunset-booth',
    title: "Macha's Sunset Booth",
    subtitle: 'Corner lounge against the signature bamboo wall',
    image: '/assets/cafe/6.jpeg',
    objectPosition: '50% 72%',
    mood: 'Golden Hour',
  },
  {
    id: 'starlit-entrance',
    title: 'Starlit 1st-Floor Entrance',
    subtitle: 'Glowing palm signpost & lit archway beside Star Zudio',
    image: '/assets/cafe/13.jpeg',
    objectPosition: '50% 62%',
    mood: 'Arrival',
  },
  {
    id: 'bamboo-canopy',
    title: 'Sunlit Bamboo Canopy',
    subtitle: 'Shaded pergola seating catching the golden sky',
    image: '/assets/cafe/1.jpeg',
    objectPosition: '50% 58%',
    mood: 'Golden Hour',
    note: 'Hand-lashed bamboo rafters filter the late-afternoon Hyderabad sun while woven cane shades sway above quiet two-tops.',
  },
  {
    id: 'al-fresco-row',
    title: 'Al-Fresco Booth Row',
    subtitle: 'Breezy open-air tables lined with potted palms',
    image: '/assets/cafe/10.jpeg',
    objectPosition: '50% 72%',
    mood: 'Open Air',
    note: 'Semi-private bamboo cubbies framed in greenery—made for long catch-ups, iced matcha, and unhurried evening plates.',
  },
  {
    id: 'lit-stairway',
    title: 'Archway & Palm Stairs',
    subtitle: 'Warm step lighting welcoming evening guests upstairs',
    image: '/assets/cafe/13.jpeg',
    objectPosition: '50% 54%',
    mood: 'After Dusk',
    note: 'Step off Sagar Ring Road through our illuminated mint-wood arch and palm-lined stairs straight into the open-air terrace.',
  },
  {
    id: 'indoor-lounge',
    title: 'Indoor Cane Lounge',
    subtitle: 'Air-conditioned timber tables & botanical arch walls',
    image: '/assets/cafe/17.jpeg',
    objectPosition: '50% 70%',
    mood: 'Indoor Calm',
    note: 'Cool, quiet indoor seating with natural cane benches, warm rope pendants, and soft backlit botanical panels.',
  },
  {
    id: 'indoor-bar-view',
    title: 'Evening Lounge Seating',
    subtitle: 'Quiet booths for slow coffee & long conversations',
    image: '/assets/cafe/16.jpeg',
    objectPosition: '50% 68%',
    mood: 'Indoor Calm',
    note: 'Tucked beside the bar counter for remote work afternoons, birthday dinners, and cozy late-evening desserts.',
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
