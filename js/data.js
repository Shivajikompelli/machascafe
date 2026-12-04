/* =========================================================
   Macha's Coffee & Kitchen — Real Instagram Media & Menu
   ========================================================= */

const U = (id, w = 800) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

window.SITE = {
  phone: "919676498396",

  // TODO(client): replace with the real Instagram handle
  instagram: "machascoffeeandkitchen",

  /* ---------- Featured Hero Live Reels ---------- */
  heroReels: [
    {
      label: "01 Mocha",
      title: "Signature Mocha Coffee",
      subtitle: "Velvety cocoa & fresh espresso",
      video: "assets/reels/mocha.mp4",
      poster: "assets/posters/mocha.jpg",
      dishName: "Signature Mocha Coffee",
      price: 179
    },
    {
      label: "02 Paneer",
      title: "Smoky Grilled Paneer",
      subtitle: "Char-kissed vegetarian favorite",
      video: "assets/reels/grilled-paneer.mp4",
      poster: "assets/posters/grilled-paneer.jpg",
      dishName: "Smoky Grilled Paneer",
      price: 259
    },
    {
      label: "03 Pasta",
      title: "Alfredo Veg Pasta",
      subtitle: "Creamy parmesan & garlic bread",
      video: "assets/reels/alfredo-pasta.mp4",
      poster: "assets/posters/alfredo-pasta.jpg",
      dishName: "Alfredo Veg Pasta",
      price: 249
    },
    {
      label: "04 Rice Bowl",
      title: "Chilli Chicken Rice Bowl",
      subtitle: "Macha's OG Indo-Chinese fusion",
      video: "assets/reels/chilli-chicken-bowl.mp4",
      poster: "assets/posters/chilli-chicken-bowl.jpg",
      dishName: "Chilli Chicken Rice Bowl",
      price: 269
    },
    {
      label: "05 Brownie",
      title: "Chocolate with Brownie",
      subtitle: "Warm fudgy brownie & rich cocoa",
      video: "assets/reels/brownie.mp4",
      poster: "assets/posters/brownie.jpg",
      dishName: "Chocolate with Brownie",
      price: 189
    }
  ],

  /* ---------- Menu (real Macha's dishes & reels) ---------- */
  menu: {
    coffee: [
      { name: "Signature Mocha Coffee", desc: "Rich dark cocoa swirled into fresh espresso microfoam", price: 179, img: "assets/posters/mocha.jpg", reel: "assets/reels/mocha.mp4", tag: "House Favorite" },
      { name: "Macha's House Coffee", desc: "Classic South Indian high-pour filter coffee in brass davara", price: 159, img: "assets/posters/machas-coffee.jpg", reel: "assets/reels/machas-coffee.mp4" },
      { name: "Watermelon Lychee Fizz", desc: "Fresh chilled watermelon, floral lychee, mint and lime", price: 169, img: "assets/photos/watermelon-fizz.jpg", tag: "Signature" },
      { name: "Slow Cold Brew", desc: "16-hour cold steep served clear over hand-cut ice", price: 169, img: U("photo-1559496417-e7f25cb247f3") },
      { name: "Ceremonial Matcha Latte", desc: "Whisked ceremonial-grade matcha with oat or dairy milk", price: 199, img: U("photo-1515823064-d6e0c04616a7") }
    ],
    kitchen: [
      { name: "Handcrafted European Ravioli", desc: "Artisan stuffed pasta parcels finished with tomato reduction and pomegranate", price: 299, img: "assets/photos/ravioli.jpg", tag: "Chef's Craft" },
      { name: "Classic French Ballotine", desc: "Deboned, rolled, gently poached and seared over herb cream velouté", price: 349, img: "assets/photos/ballotine.jpg", tag: "Chef's Craft" },
      { name: "Broccoli Cheese Pepper", desc: "Fresh florets tossed in rich cheddar cream sauce with cracked pepper", price: 229, img: "assets/photos/broccoli-card.jpg", tag: "Must Try" },
      { name: "Alfredo Veg Pasta", desc: "Creamy parmesan penne with olives, peppers and toasted garlic bread", price: 249, img: "assets/photos/alfredo-card.jpg", reel: "assets/reels/alfredo-pasta.mp4", tag: "House Favorite" },
      { name: "Smoky Grilled Paneer", desc: "Spice-marinated cottage cheese char-grilled with house glaze", price: 259, img: "assets/posters/grilled-paneer.jpg", reel: "assets/reels/grilled-paneer.mp4", tag: "Veg Favorite" },
      { name: "Chilli Chicken Rice Bowl", desc: "Fragrant wok-tossed fried rice paired with saucy Indo-Chinese chicken", price: 269, img: "assets/posters/chilli-chicken-bowl.jpg", reel: "assets/reels/chilli-chicken-bowl.mp4", tag: "The OG" }
    ],
    sweet: [
      { name: "Chocolate with Brownie", desc: "Warm molten chocolate poured over crisp-edged dark fudge brownie", price: 189, img: "assets/posters/brownie.jpg", reel: "assets/reels/brownie.mp4", tag: "House Favorite" },
      { name: "Creamy Mango Dessert", desc: "Fresh diced mango layered with whipped cream and crushed pistachios", price: 179, img: "assets/posters/mango-mocktails.jpg", reel: "assets/reels/mango-mocktails.mp4", tag: "Seasonal", pos: "center 38%" },
      { name: "Oreo Thick Shake", desc: "Crushed dark chocolate cookies spun with vanilla gelato", price: 169, img: U("photo-1572490122747-3968b75cc699") },
      { name: "Blueberry Cheesecake", desc: "Baked cream cheesecake topped with wild blueberry compote", price: 199, img: U("photo-1533134242443-d4fd215305ad") }
    ]
  },

  /* ---------- Open-air 3D capsule carousel (100% real Macha's venue & bar photos) ---------- */
  dining: [
    { img: "assets/photos/courtyard-pergola.jpg", caption: "Bamboo Pergolas", sub: "Open-Air Evening Glow", reel: "assets/reels/must-try.mp4" },
    { img: "assets/photos/courtyard-real.jpg", caption: "Palm Courtyard", sub: "Breezy Al-Fresco Tables", reel: "assets/reels/must-try.mp4" },
    { img: "assets/photos/courtyard-stairs.jpg", caption: "Starlit Entrance", sub: "Beside Star Zudio", reel: "assets/reels/must-try.mp4" },
    { img: "assets/photos/courtyard-lounge.jpg", caption: "Indoor Lounge", sub: "Calm Sunlit Corner", reel: "assets/reels/must-try.mp4" },
    { img: "assets/photos/watermelon-fizz.jpg", caption: "Evening Pours", sub: "Mocktails Under Lights" },
    { img: "assets/posters/machas-coffee.jpg", caption: "Live Coffee Bar", sub: "Brass Davara Pours", reel: "assets/reels/machas-coffee.mp4" }
  ],

  /* ---------- All 8 Real Instagram Reels (.mp4) ---------- */
  reels: [
    { title: "Signature Mocha Coffee", tag: "Coffee Bar", video: "assets/reels/mocha.mp4", cover: "assets/posters/mocha.jpg", dishName: "Signature Mocha Coffee", price: 179 },
    { title: "Smoky Grilled Paneer", tag: "Kitchen", video: "assets/reels/grilled-paneer.mp4", cover: "assets/posters/grilled-paneer.jpg", dishName: "Smoky Grilled Paneer", price: 259 },
    { title: "Alfredo Veg Pasta", tag: "Kitchen", video: "assets/reels/alfredo-pasta.mp4", cover: "assets/posters/alfredo-pasta.jpg", dishName: "Alfredo Veg Pasta", price: 249 },
    { title: "Chilli Chicken Rice Bowl", tag: "Kitchen", video: "assets/reels/chilli-chicken-bowl.mp4", cover: "assets/posters/chilli-chicken-bowl.jpg", dishName: "Chilli Chicken Rice Bowl", price: 269 },
    { title: "Chocolate with Brownie", tag: "Dessert", video: "assets/reels/brownie.mp4", cover: "assets/posters/brownie.jpg", dishName: "Chocolate with Brownie", price: 189 },
    { title: "Macha's House Coffee", tag: "Coffee Bar", video: "assets/reels/machas-coffee.mp4", cover: "assets/posters/machas-coffee.jpg", dishName: "Macha's House Coffee", price: 159 },
    { title: "Mango Dessert & Mocktails", tag: "Dessert", video: "assets/reels/mango-mocktails.mp4", cover: "assets/posters/mango-mocktails.jpg", dishName: "Creamy Mango Dessert", price: 179 },
    { title: "Must-Try Courtyard Tour", tag: "Tour", video: "assets/reels/must-try.mp4", cover: "assets/posters/must-try.jpg", dishName: "Broccoli Cheese Pepper", price: 229 }
  ],

  /* ---------- Reviews (sample text for the demo — swap for real Google reviews) ---------- */
  reviews: [
    { name: "Sai K.", text: "Best cold coffee and mocha near Sagar Ring Road. The outdoor courtyard at night has a great atmosphere.", stars: 5 },
    { name: "Priya R.", text: "Came for coffee, stayed for the Alfredo pasta and grilled paneer. Staff are attentive and quick.", stars: 5 },
    { name: "Mohammed A.", text: "Easy place to meet friends beside Star Zudio. The Chilli Chicken Rice Bowl is seriously flavorful.", stars: 5 },
    { name: "Divya S.", text: "Calm outdoor tables, thoughtful lighting, and the Broccoli Cheese Pepper is genuinely comforting.", stars: 5 },
    { name: "Rahul V.", text: "Drive-through pickup is super convenient on the commute home. Coffee always arrives piping hot.", stars: 4 },
    { name: "Ananya M.", text: "Hosted a small birthday dinner on the open-air deck and the team looked after our table seamlessly.", stars: 5 },
    { name: "Karthik P.", text: "Watermelon Lychee Fizz + Chocolate Brownie make for an ideal evening. Parking outside is effortless.", stars: 5 },
    { name: "Sneha T.", text: "Clean, unhurried, and welcoming. Easily my favourite neighbourhood café to read or work from.", stars: 5 }
  ]
};
