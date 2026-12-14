export type SolutionTab = 'ENERGY & FOCUS' | 'PAIN RELIEF' | 'RECREATION' | 'PETS';

export type PageRoute =
  | { view: 'home' }
  | { view: 'chocolates' }
  | { view: 'sample-sizes' }
  | { view: 'topicals' }
  | { view: 'sleep-recovery' }
  | { view: 'mushroom-gummies' }
  | { view: 'blog' }
  | { view: 'collection'; title: string; filterBrand?: string; filterType?: string; filterEffect?: string };

export interface CategoryCardItem {
  id: string;
  title: string;
  cta: string;
  targetTab: SolutionTab;
  visualType: 'energy' | 'sleep' | 'roadtrip' | 'happycaps' | 'lionsmane' | 'disposables' | 'pets';
}

export type VisualKey =
  | 'lions-mane'
  | 'happy-caps'
  | 'road-trip-orange'
  | 'road-trip-pink'
  | 'sleep-blackberry'
  | 'energy-cans'
  | 'road-trip-lime'
  | 'disposables-fvkd'
  | 'pets-chews'
  | 'recover-strawberry'
  | 'relief-balm'
  | 'calm-tincture'
  | 'chill-delta'
  | 'pets-tincture'
  | 'pets-salmon'
  | 'pets-joint'
  | 'choc-cookies'
  | 'choc-milk'
  | 'choc-orange'
  | 'choc-strawberry'
  | 'topical-stick'
  | 'topical-joint'
  | 'topical-serum'
  | 'topical-gel'
  | 'topical-spa-oil'
  | 'topical-massage-oil'
  | 'sleep-drops'
  | 'sample-daly'
  | 'sample-stardust'
  | 'sample-pet-calm'
  | 'sample-stress-orange'
  | 'sample-sleep-cbn'
  | 'sample-recover-cbg'
  | 'sample-pet-joint'
  | 'motel-cherry'
  | 'motel-peach'
  | 'stardust-blue'
  | 'stardust-pineapple'
  | 'stardust-strawberry'
  | 'stardust-greenapple'
  | 'stardust-rocketpop'
  | 'stardust-sunset'
  | 'stardust-watermelon'
  | 'stardust-cottoncandy';

export interface ProductItem {
  id: string;
  name: string;
  price: number;
  subscriptionDiscount: number;
  categoryTab: SolutionTab;
  effects: string[];
  visualKey: VisualKey;
  brand?: 'ERTH WELLNESS' | 'ARTHRIDIOL' | 'ROAD TRIP MUSHROOM CO.' | 'HAPPY CAPS' | 'DĀLY' | 'DAILY PET CO.';
  productType?: string;
  gummyType?: string;
  chocolateType?: string;
  reviewsCount?: number;
  isFromPrice?: boolean;
  isChooseOptions?: boolean;
  isSoldOut?: boolean;
  isSampleBanner?: boolean;
  collections?: string[];
}

export interface TestimonialItem {
  id: string;
  quoteTitle: string;
  quoteBody: string;
  author: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BlogPostItem {
  id: string;
  tag: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
  visualKey: VisualKey;
}

export const ASSETS = {
  hero: '/src/assets/images/hero_erth_gummies_1796899878033.jpg',
  energyCans: '/src/assets/images/cat_energy_hydration_1796899879140.jpg',
  sleepGummies: '/src/assets/images/cat_sleep_gummies_1796899881013.jpg',
  roadTrip: '/src/assets/images/cat_road_trip_1796899881804.jpg',
  lionsMane: '/src/assets/images/prod_lions_mane_1796899879072.jpg',
  pets: '/src/assets/images/cat_pets_wellness_1796899882512.jpg',
  blogHero: '/src/assets/images/hero_blog_wellness_1796911356015.jpg',
  chocolateBars: '/src/assets/images/prod_chocolate_bars_1796911356105.jpg',
  topicalsRelief: '/src/assets/images/prod_topicals_relief_1796911357839.jpg',
  cbnMolecule: '/src/assets/images/cbn_sleep_molecule_1796911356636.jpg',
} as const;

export const CATEGORIES: CategoryCardItem[] = [
  {
    id: 'energy-hydration',
    title: 'Energy + Hydration',
    cta: 'SHOP DAILY',
    targetTab: 'ENERGY & FOCUS',
    visualType: 'energy',
  },
  {
    id: 'sleep-gummies',
    title: 'Sleep Gummies',
    cta: 'GUMMIES FOR SLEEP',
    targetTab: 'PAIN RELIEF',
    visualType: 'sleep',
  },
  {
    id: 'road-trip',
    title: 'Road Trip',
    cta: 'SHOP ROAD TRIP',
    targetTab: 'RECREATION',
    visualType: 'roadtrip',
  },
  {
    id: 'happy-caps',
    title: 'Happy Caps',
    cta: 'SHOP HAPPY CAPS',
    targetTab: 'ENERGY & FOCUS',
    visualType: 'happycaps',
  },
  {
    id: 'lions-mane',
    title: "Lion's Mane Gummies",
    cta: "SHOP LION'S MANE GUMMIES",
    targetTab: 'ENERGY & FOCUS',
    visualType: 'lionsmane',
  },
  {
    id: 'disposables',
    title: 'Disposables',
    cta: 'SHOP DISPOSABLES',
    targetTab: 'RECREATION',
    visualType: 'disposables',
  },
  {
    id: 'pets',
    title: 'Pets',
    cta: 'SHOP PETS',
    targetTab: 'PETS',
    visualType: 'pets',
  },
];

// Home Page Featured 16 Products (4 per tab)
export const PRODUCTS: ProductItem[] = [
  {
    id: 'lions-mane-nootropic',
    name: "Lion's Mane Nootropic Gummies by Erth Wellness – 10:1 Fruiting Body Extract – Cognitive Support",
    price: 24.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'ENERGY & FOCUS',
    effects: ['Focus', 'Stress'],
    visualKey: 'lions-mane',
    brand: 'ERTH WELLNESS',
    productType: 'Gummies',
    gummyType: 'Lions Mane Gummies',
    reviewsCount: 214,
  },
  {
    id: 'happy-caps-road-trip',
    name: 'Happy Caps® x Road Trip - MICRODOSED Gummies + Functional Mushrooms - Passion Fruit',
    price: 29.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'ENERGY & FOCUS',
    effects: ['Focus', 'Chill'],
    visualKey: 'happy-caps',
    brand: 'HAPPY CAPS',
    productType: 'Gummies',
    gummyType: 'Mushroom Gummies',
    reviewsCount: 189,
  },
  {
    id: 'road-trip-orange',
    name: 'Road Trip - MICRODOSED Gummies + Functional Mushrooms - Orange',
    price: 29.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'ENERGY & FOCUS',
    effects: ['Focus', 'Relief'],
    visualKey: 'road-trip-orange',
    brand: 'ROAD TRIP MUSHROOM CO.',
    productType: 'Gummies',
    gummyType: 'Mushroom Gummies',
    reviewsCount: 669,
  },
  {
    id: 'road-trip-pink-lemonade',
    name: 'Road Trip - MICRODOSED Gummies + Functional Mushrooms - Pink Lemonade',
    price: 29.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'ENERGY & FOCUS',
    effects: ['Focus', 'Chill'],
    visualKey: 'road-trip-pink',
    brand: 'ROAD TRIP MUSHROOM CO.',
    productType: 'Gummies',
    gummyType: 'Mushroom Gummies',
    reviewsCount: 117,
  },
  {
    id: 'recover-strawberry-cbg',
    name: 'Recover Gummies – 750mg CBG + 750mg CBD – Strawberry Mango Flavored',
    price: 34.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'PAIN RELIEF',
    effects: ['Pain', 'Relief'],
    visualKey: 'recover-strawberry',
    brand: 'ERTH WELLNESS',
    productType: 'Gummies',
    gummyType: 'Relief & Recovery Gummies',
    reviewsCount: 412,
  },
  {
    id: 'sleep-blackberry-cbn',
    name: 'Sleep CBN Gummies – THC-Free | Sleepy Blackberry (600mg)',
    price: 34.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'PAIN RELIEF',
    effects: ['Sleep', 'Stress'],
    visualKey: 'sleep-blackberry',
    brand: 'ERTH WELLNESS',
    productType: 'Gummies',
    gummyType: 'Gummies for Sleep',
    reviewsCount: 357,
  },
  {
    id: 'relief-topical-balm',
    name: 'Arthridiol - Joint Relief Cream - 3000mg',
    price: 39.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'PAIN RELIEF',
    effects: ['Pain', 'Relief'],
    visualKey: 'topical-joint',
    brand: 'ARTHRIDIOL',
    productType: 'Topicals',
    reviewsCount: 37,
  },
  {
    id: 'calm-balance-tincture',
    name: 'Daily Balance Broad Spectrum Tincture – 1500mg Natural Citrus Dropper',
    price: 44.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'PAIN RELIEF',
    effects: ['Stress', 'Relief'],
    visualKey: 'calm-tincture',
    brand: 'ERTH WELLNESS',
    productType: 'Tinctures',
    reviewsCount: 98,
  },
  {
    id: 'road-trip-lime-blend',
    name: 'Desert Stardust Mushroom Gummies - Green Apple',
    price: 7.5,
    subscriptionDiscount: 0.25,
    categoryTab: 'RECREATION',
    effects: ['Chill', 'Focus'],
    visualKey: 'stardust-greenapple',
    brand: 'ROAD TRIP MUSHROOM CO.',
    productType: 'Gummies',
    gummyType: 'Mushroom Gummies',
    reviewsCount: 12674,
    isFromPrice: true,
  },
  {
    id: 'fvkd-disposable-blend',
    name: 'FVKD Exotics Reserve Botanical Disposable – 3.5g Sugar Blend – Live Resin',
    price: 34.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'RECREATION',
    effects: ['Chill', 'Sleep'],
    visualKey: 'disposables-fvkd',
    brand: 'ERTH WELLNESS',
    productType: 'Disposables & Pre-Rolls',
    reviewsCount: 205,
  },
  {
    id: 'energy-hydration-pack',
    name: 'DĀLY - Energy + Electrolyte Drink - (SAMPLE 4-PACK)',
    price: 14.0,
    subscriptionDiscount: 0.25,
    categoryTab: 'RECREATION',
    effects: ['Focus', 'Chill'],
    visualKey: 'energy-cans',
    brand: 'DĀLY',
    productType: 'Beverages',
    reviewsCount: 164,
  },
  {
    id: 'chill-nightcap-chews',
    name: 'Desert Stardust Mushroom Chocolate Bar - Cookies & Cream',
    price: 29.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'RECREATION',
    effects: ['Chill', 'Sleep', 'Stress'],
    visualKey: 'choc-cookies',
    brand: 'ROAD TRIP MUSHROOM CO.',
    productType: 'Chocolate',
    chocolateType: 'Cookies & Cream',
    reviewsCount: 39,
  },
  {
    id: 'daily-pet-calm-chews',
    name: 'Calming Chews+ for Dogs - 50mg CBD : 25mg CBN - (5-Piece Sample Size)',
    price: 28.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'PETS',
    effects: ['Stress', 'Relief'],
    visualKey: 'pets-chews',
    brand: 'DAILY PET CO.',
    productType: 'Pets',
    reviewsCount: 237,
  },
  {
    id: 'daily-pet-tincture',
    name: 'Daily Pet Co. – Organic Hemp Wellness Oil Drops – 600mg Unflavored',
    price: 31.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'PETS',
    effects: ['Pain', 'Relief'],
    visualKey: 'pets-tincture',
    brand: 'DAILY PET CO.',
    productType: 'Pets',
    reviewsCount: 142,
  },
  {
    id: 'daily-pet-salmon-bites',
    name: 'Daily Pet Co. – Wild Alaskan Salmon Skin & Coat Chews – 450mg Broad Spectrum',
    price: 29.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'PETS',
    effects: ['Chill', 'Relief'],
    visualKey: 'pets-salmon',
    brand: 'DAILY PET CO.',
    productType: 'Pets',
    reviewsCount: 88,
  },
  {
    id: 'daily-pet-hip-joint',
    name: 'Hip & Joint Chews+ for Dogs - 50mg CBD : 25mg CBG - (5-Piece Sample Size)',
    price: 33.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'PETS',
    effects: ['Pain', 'Relief'],
    visualKey: 'pets-joint',
    brand: 'DAILY PET CO.',
    productType: 'Pets',
    reviewsCount: 119,
  },
];

// Dedicated Collection Catalog matching the exact 8 screenshots
export const COLLECTION_PRODUCTS: ProductItem[] = [
  // CHOCOLATES (4 bars)
  {
    id: 'col-choc-cookies',
    name: 'Desert Stardust Mushroom Chocolate Bar - Cookies & Cream',
    price: 29.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'RECREATION',
    effects: ['Recreational Use', 'Chill'],
    visualKey: 'choc-cookies',
    brand: 'ROAD TRIP MUSHROOM CO.',
    productType: 'Chocolate',
    chocolateType: 'Cookies & Cream',
    reviewsCount: 39,
    collections: ['chocolates', 'mushroom-gummies'],
  },
  {
    id: 'col-choc-milk',
    name: 'Desert Stardust Mushroom Chocolate Bar - Milk Chocolate',
    price: 29.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'RECREATION',
    effects: ['Recreational Use', 'Chill'],
    visualKey: 'choc-milk',
    brand: 'ROAD TRIP MUSHROOM CO.',
    productType: 'Chocolate',
    chocolateType: 'Milk Chocolate',
    reviewsCount: 23,
    collections: ['chocolates', 'mushroom-gummies'],
  },
  {
    id: 'col-choc-orange',
    name: 'Desert Stardust Mushroom Chocolate Bar - Dark Chocolate Orange',
    price: 29.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'RECREATION',
    effects: ['Recreational Use', 'Focus'],
    visualKey: 'choc-orange',
    brand: 'ROAD TRIP MUSHROOM CO.',
    productType: 'Chocolate',
    chocolateType: 'Dark Chocolate',
    reviewsCount: 34,
    collections: ['chocolates', 'mushroom-gummies'],
  },
  {
    id: 'col-choc-strawberry',
    name: 'Desert Stardust Mushroom Chocolate Bar - Strawberry Crunch',
    price: 29.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'RECREATION',
    effects: ['Recreational Use', 'Chill'],
    visualKey: 'choc-strawberry',
    brand: 'ROAD TRIP MUSHROOM CO.',
    productType: 'Chocolate',
    chocolateType: 'White Chocolate',
    reviewsCount: 23,
    isSoldOut: true,
    collections: ['chocolates', 'mushroom-gummies'],
  },

  // TOPICALS (6 products matching screenshot)
  {
    id: 'col-top-stick',
    name: 'Arthridiol - Topical Stick - 3000mg',
    price: 39.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'PAIN RELIEF',
    effects: ['Pain & Relief'],
    visualKey: 'topical-stick',
    brand: 'ARTHRIDIOL',
    productType: 'Topicals',
    reviewsCount: 52,
    collections: ['topicals'],
  },
  {
    id: 'col-top-joint',
    name: 'Arthridiol - Joint Relief Cream - 3000mg',
    price: 39.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'PAIN RELIEF',
    effects: ['Pain & Relief'],
    visualKey: 'topical-joint',
    brand: 'ARTHRIDIOL',
    productType: 'Topicals',
    reviewsCount: 37,
    collections: ['topicals'],
  },
  {
    id: 'col-top-serum',
    name: 'CBD Face Serum - Tone & Hydrate - 500MG',
    price: 29.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'PAIN RELIEF',
    effects: ['Stress & Anxiety'],
    visualKey: 'topical-serum',
    brand: 'ERTH WELLNESS',
    productType: 'Topicals',
    reviewsCount: 26,
    collections: ['topicals'],
  },
  {
    id: 'col-top-gel',
    name: 'Arthridiol - Muscle Gel - 3000mg CBD',
    price: 39.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'PAIN RELIEF',
    effects: ['Pain & Relief'],
    visualKey: 'topical-gel',
    brand: 'ARTHRIDIOL',
    productType: 'Topicals',
    reviewsCount: 15,
    collections: ['topicals'],
  },
  {
    id: 'col-top-spa-oil',
    name: 'CBD Massage Oil - Spa Original - 1500 MG (THC Free)',
    price: 29.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'PAIN RELIEF',
    effects: ['Pain & Relief', 'Stress & Anxiety'],
    visualKey: 'topical-spa-oil',
    brand: 'ERTH WELLNESS',
    productType: 'Topicals',
    reviewsCount: 20,
    collections: ['topicals'],
  },
  {
    id: 'col-top-massage',
    name: 'Arthridiol - Massage Oil - 3000mg',
    price: 39.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'PAIN RELIEF',
    effects: ['Pain & Relief'],
    visualKey: 'topical-massage-oil',
    brand: 'ARTHRIDIOL',
    productType: 'Topicals',
    reviewsCount: 9,
    collections: ['topicals'],
  },

  // SAMPLE SIZES (7 products matching screenshot)
  {
    id: 'col-samp-daly',
    name: 'DĀLY - Energy + Electrolyte Drink - (SAMPLE 4-PACK)',
    price: 14.0,
    subscriptionDiscount: 0.25,
    categoryTab: 'ENERGY & FOCUS',
    effects: ['Focus & Creativity'],
    visualKey: 'sample-daly',
    brand: 'DĀLY',
    productType: 'Sample Sizes',
    collections: ['sample-sizes'],
  },
  {
    id: 'col-samp-stardust',
    name: 'Desert Stardust Mushroom Gummies - 2-Piece Pouch (Sample Size)',
    price: 9.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'RECREATION',
    effects: ['Recreational Use'],
    visualKey: 'sample-stardust',
    brand: 'ROAD TRIP MUSHROOM CO.',
    productType: 'Sample Sizes',
    reviewsCount: 12674,
    isChooseOptions: true,
    collections: ['sample-sizes'],
  },
  {
    id: 'col-samp-pet-calm',
    name: 'Calming Chews+ for Dogs - 50mg CBD : 25mg CBN - (5-Piece Sample Size)',
    price: 7.5,
    subscriptionDiscount: 0.25,
    categoryTab: 'PETS',
    effects: ['Pets'],
    visualKey: 'sample-pet-calm',
    brand: 'DAILY PET CO.',
    productType: 'Sample Sizes',
    reviewsCount: 237,
    isSampleBanner: true,
    collections: ['sample-sizes'],
  },
  {
    id: 'col-samp-stress',
    name: 'THC Free STRESS Gummies - Juicy Orange - 100mg (SAMPLE PACK)',
    price: 2.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'PAIN RELIEF',
    effects: ['Stress & Anxiety'],
    visualKey: 'sample-stress-orange',
    brand: 'ERTH WELLNESS',
    productType: 'Sample Sizes',
    reviewsCount: 309,
    collections: ['sample-sizes'],
  },
  {
    id: 'col-samp-sleep',
    name: 'THC-Free SLEEP CBN Gummies - Sleepy Blackberry (40mg SAMPLE PACK)',
    price: 2.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'PAIN RELIEF',
    effects: ['Sleep + Recovery'],
    visualKey: 'sample-sleep-cbn',
    brand: 'ERTH WELLNESS',
    productType: 'Sample Sizes',
    reviewsCount: 375,
    collections: ['sample-sizes'],
  },
  {
    id: 'col-samp-recover',
    name: 'THC-Free Recover Gummies – CBD + CBG | Strawberry Mango (50mg SAMPLE PACK)',
    price: 2.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'PAIN RELIEF',
    effects: ['Pain & Relief', 'Sleep + Recovery'],
    visualKey: 'sample-recover-cbg',
    brand: 'ERTH WELLNESS',
    productType: 'Sample Sizes',
    reviewsCount: 151,
    collections: ['sample-sizes'],
  },
  {
    id: 'col-samp-pet-joint',
    name: 'Hip & Joint Chews+ for Dogs - 50mg CBD : 25mg CBG - (5-Piece Sample Size)',
    price: 7.5,
    subscriptionDiscount: 0.25,
    categoryTab: 'PETS',
    effects: ['Pets'],
    visualKey: 'sample-pet-joint',
    brand: 'DAILY PET CO.',
    productType: 'Sample Sizes',
    isSampleBanner: true,
    isSoldOut: true,
    collections: ['sample-sizes'],
  },

  // SLEEP + RECOVERY (2 exact products matching screenshot)
  {
    id: 'col-sleep-cbn-gummies',
    name: 'Sleep CBN Gummies – THC-Free | Sleepy Blackberry (600mg)',
    price: 34.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'PAIN RELIEF',
    effects: ['Sleep + Recovery'],
    visualKey: 'sleep-blackberry',
    brand: 'ERTH WELLNESS',
    productType: 'Gummies',
    gummyType: 'Gummies for Sleep',
    reviewsCount: 357,
    collections: ['sleep-recovery'],
  },
  {
    id: 'col-sleep-drops',
    name: 'Water Soluble CBD + CBN Sleep Aid Drops - 750mg CBD + 250mg CBN',
    price: 39.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'PAIN RELIEF',
    effects: ['Sleep + Recovery'],
    visualKey: 'sleep-drops',
    brand: 'ERTH WELLNESS',
    productType: 'Tinctures',
    reviewsCount: 54,
    collections: ['sleep-recovery'],
  },

  // MUSHROOM GUMMIES BEST SELLERS (12 gummy SKUs + 4 chocolate bars above = 16 total!)
  {
    id: 'col-motel-cherry',
    name: 'Motel Magic Mushroom Gummies - Black Cherry',
    price: 29.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'RECREATION',
    effects: ['Recreational Use'],
    visualKey: 'motel-cherry',
    brand: 'ROAD TRIP MUSHROOM CO.',
    productType: 'Gummies',
    gummyType: 'Mushroom Gummies',
    reviewsCount: 14,
    collections: ['mushroom-gummies'],
  },
  {
    id: 'col-motel-peach',
    name: 'Motel Magic Mushroom Gummies - Juicy Peach',
    price: 29.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'RECREATION',
    effects: ['Recreational Use'],
    visualKey: 'motel-peach',
    brand: 'ROAD TRIP MUSHROOM CO.',
    productType: 'Gummies',
    gummyType: 'Mushroom Gummies',
    reviewsCount: 7,
    collections: ['mushroom-gummies'],
  },
  {
    id: 'col-stardust-blue',
    name: 'Desert Stardust Mushroom Gummies - Blue Raspberry',
    price: 7.5,
    subscriptionDiscount: 0.25,
    categoryTab: 'RECREATION',
    effects: ['Recreational Use', 'Focus & Creativity'],
    visualKey: 'stardust-blue',
    brand: 'ROAD TRIP MUSHROOM CO.',
    productType: 'Gummies',
    gummyType: 'Mushroom Gummies',
    reviewsCount: 12674,
    isFromPrice: true,
    isChooseOptions: true,
    collections: ['mushroom-gummies'],
  },
  {
    id: 'col-stardust-pineapple',
    name: 'Desert Stardust Mushroom Gummies - Pineapple',
    price: 7.5,
    subscriptionDiscount: 0.25,
    categoryTab: 'RECREATION',
    effects: ['Recreational Use', 'Focus & Creativity'],
    visualKey: 'stardust-pineapple',
    brand: 'ROAD TRIP MUSHROOM CO.',
    productType: 'Gummies',
    gummyType: 'Mushroom Gummies',
    reviewsCount: 12674,
    isFromPrice: true,
    isChooseOptions: true,
    collections: ['mushroom-gummies'],
  },
  {
    id: 'col-stardust-strawberry',
    name: 'Desert Stardust Mushroom Gummies - Strawberry',
    price: 7.5,
    subscriptionDiscount: 0.25,
    categoryTab: 'RECREATION',
    effects: ['Recreational Use'],
    visualKey: 'stardust-strawberry',
    brand: 'ROAD TRIP MUSHROOM CO.',
    productType: 'Gummies',
    gummyType: 'Mushroom Gummies',
    reviewsCount: 12674,
    isFromPrice: true,
    isChooseOptions: true,
    collections: ['mushroom-gummies'],
  },
  {
    id: 'col-stardust-greenapple',
    name: 'Desert Stardust Mushroom Gummies - Green Apple',
    price: 7.5,
    subscriptionDiscount: 0.25,
    categoryTab: 'RECREATION',
    effects: ['Recreational Use'],
    visualKey: 'stardust-greenapple',
    brand: 'ROAD TRIP MUSHROOM CO.',
    productType: 'Gummies',
    gummyType: 'Mushroom Gummies',
    reviewsCount: 12674,
    isFromPrice: true,
    isChooseOptions: true,
    collections: ['mushroom-gummies'],
  },
  {
    id: 'col-micro-orange',
    name: 'Road Trip - MICRODOSED Gummies + Functional Mushrooms - Orange',
    price: 29.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'ENERGY & FOCUS',
    effects: ['Focus & Creativity'],
    visualKey: 'road-trip-orange',
    brand: 'ROAD TRIP MUSHROOM CO.',
    productType: 'Gummies',
    gummyType: 'Mushroom Gummies',
    reviewsCount: 669,
    collections: ['mushroom-gummies'],
  },
  {
    id: 'col-stardust-rocketpop',
    name: 'Desert Stardust Mushroom Gummies - Rocket Pop',
    price: 7.5,
    subscriptionDiscount: 0.25,
    categoryTab: 'RECREATION',
    effects: ['Recreational Use'],
    visualKey: 'stardust-rocketpop',
    brand: 'ROAD TRIP MUSHROOM CO.',
    productType: 'Gummies',
    gummyType: 'Mushroom Gummies',
    reviewsCount: 12674,
    isFromPrice: true,
    isChooseOptions: true,
    collections: ['mushroom-gummies'],
  },
  {
    id: 'col-stardust-sunset',
    name: 'Desert Stardust Mushroom Gummies - Sunset Punch',
    price: 7.5,
    subscriptionDiscount: 0.25,
    categoryTab: 'RECREATION',
    effects: ['Recreational Use'],
    visualKey: 'stardust-sunset',
    brand: 'ROAD TRIP MUSHROOM CO.',
    productType: 'Gummies',
    gummyType: 'Mushroom Gummies',
    reviewsCount: 12674,
    isFromPrice: true,
    isChooseOptions: true,
    collections: ['mushroom-gummies'],
  },
  {
    id: 'col-stardust-watermelon',
    name: 'Desert Stardust Mushroom Gummies - Watermelon',
    price: 7.5,
    subscriptionDiscount: 0.25,
    categoryTab: 'RECREATION',
    effects: ['Recreational Use'],
    visualKey: 'stardust-watermelon',
    brand: 'ROAD TRIP MUSHROOM CO.',
    productType: 'Gummies',
    gummyType: 'Mushroom Gummies',
    reviewsCount: 12674,
    isFromPrice: true,
    isChooseOptions: true,
    collections: ['mushroom-gummies'],
  },
  {
    id: 'col-stardust-cottoncandy',
    name: 'Desert Stardust Mushroom Gummies - Cotton Candy',
    price: 7.5,
    subscriptionDiscount: 0.25,
    categoryTab: 'RECREATION',
    effects: ['Recreational Use'],
    visualKey: 'stardust-cottoncandy',
    brand: 'ROAD TRIP MUSHROOM CO.',
    productType: 'Gummies',
    gummyType: 'Mushroom Gummies',
    reviewsCount: 12674,
    isFromPrice: true,
    isChooseOptions: true,
    collections: ['mushroom-gummies'],
  },
  {
    id: 'col-micro-pink',
    name: 'Road Trip - MICRODOSED Gummies + Functional Mushrooms - Pink Lemonade',
    price: 29.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'ENERGY & FOCUS',
    effects: ['Focus & Creativity'],
    visualKey: 'road-trip-pink',
    brand: 'ROAD TRIP MUSHROOM CO.',
    productType: 'Gummies',
    gummyType: 'Mushroom Gummies',
    reviewsCount: 117,
    collections: ['mushroom-gummies'],
  },
  {
    id: 'col-happy-caps-pass',
    name: 'Happy Caps® x Road Trip - MICRODOSED Gummies + Functional Mushrooms - Passion Fruit',
    price: 29.99,
    subscriptionDiscount: 0.25,
    categoryTab: 'ENERGY & FOCUS',
    effects: ['Focus & Creativity'],
    visualKey: 'happy-caps',
    brand: 'HAPPY CAPS',
    productType: 'Gummies',
    gummyType: 'Mushroom Gummies',
    reviewsCount: 189,
    collections: ['mushroom-gummies'],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quoteTitle: '"Energy That Lasts Without The Crash."',
    quoteBody:
      'These give me the boost I need to power through my workday without jitters or burnout.',
    author: 'David L.',
  },
  {
    id: 't2',
    quoteTitle: '"Stress Relief I Can Actually Feel."',
    quoteBody:
      "Within 30 minutes, I feel calmer and more balanced — it's now part of my daily routine.",
    author: 'Amanda K.',
  },
  {
    id: 't3',
    quoteTitle: '"Wellness Made Simple And Effective."',
    quoteBody:
      'Great taste, easy to use, and I can actually feel the difference. Highly recommend to anyone.',
    author: 'Brian T.',
  },
  {
    id: 't4',
    quoteTitle: '"Best Wellness Purchase Ever"',
    quoteBody: 'Affordable, tasty, and effective for relaxation and focus.',
    author: 'Sarah M.',
  },
  {
    id: 't5',
    quoteTitle: '"Perfect Sleep Support Choice"',
    quoteBody: 'Finally restful nights, these gummies improved my sleep.',
    author: 'James R.',
  },
  {
    id: 't6',
    quoteTitle: '"Reliable Daily Stress Relief"',
    quoteBody: 'Great flavor, smooth effect, consistent results every day.',
    author: 'Daniel M.',
  },
];

export const GENERAL_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'HOW DO I KNOW WHICH PRODUCT IS RIGHT FOR ME?',
    answer:
      'Start with the outcome you want most—use our Shop By Effect selector (Sleep, Stress, Relief, Pain, Focus, or Chill) or try one of our Sample Size Bundles. If you are new to botanicals, begin with a half gummy and track how you feel over 60 minutes.',
  },
  {
    id: 'faq-2',
    question: 'ARE YOUR PRODUCTS THIRD-PARTY LAB TESTED?',
    answer:
      'Yes. Every single batch is independently tested by ISO-accredited laboratories for cannabinoid potency, heavy metals, pesticides, residual solvents, and microbial purity. Transparent Certificates of Analysis (COAs) are linked directly to each batch.',
  },
  {
    id: 'faq-3',
    question: 'CAN I TRAVEL WITH THESE PRODUCTS?',
    answer:
      'All Erth Wellness hemp formulations are federally compliant under the 2018 US Farm Bill (<0.3% Delta-9 THC by dry weight). However, state and international regulations vary, so always check local destination rules before flying.',
  },
  {
    id: 'faq-4',
    question: 'HOW CAN I CONTACT CUSTOMER SUPPORT?',
    answer:
      'Our wellness specialists are available Monday through Friday, 8:00 AM – 4:00 PM PST via live chat, email at support@erthwellness.com, or toll-free at 1-888-804-3784.',
  },
];

export const SLEEP_FAQS: FaqItem[] = [
  {
    id: 'slfaq-1',
    question: 'WHICH SLEEP GUMMY IS RIGHT FOR ME: SLEEP (THC-FREE), SLEEP+, DREAM CATCHER, OR INDICA 10MG?',
    answer:
      'Choose Sleep (THC-Free) if you want zero THC with pure CBN and botanical calming terpenes. Pick Sleep+ when you want CBN paired with a gentle microdose of THC for deeper rest.',
  },
  {
    id: 'slfaq-2',
    question: 'WILL THESE SLEEP GUMMIES MAKE ME FEEL HIGH?',
    answer:
      'Our THC-Free Sleep CBN Gummies and Water Soluble Drops are non-intoxicating and contain 0.0% THC. Products labeled Sleep+ contain low-dose hemp-derived THC for a subtle evening unwind.',
  },
  {
    id: 'slfaq-3',
    question: 'HOW LONG DO SLEEP GUMMIES TAKE TO KICK IN AND HOW LONG DO THE EFFECTS LAST?',
    answer:
      'Most customers feel initial wind-down relaxation within 30 to 45 minutes, with sustained restful support lasting 6 to 8 hours through the night.',
  },
  {
    id: 'slfaq-4',
    question: 'WILL I FEEL GROGGY THE NEXT MORNING AFTER TAKING A SLEEP GUMMY?',
    answer:
      'Our formulations use balanced botanical ratios and clean ingredients designed to let you wake up clear-headed without heavy melatonin hangovers.',
  },
  {
    id: 'slfaq-5',
    question: 'CAN I TAKE THESE SLEEP GUMMIES EVERY NIGHT?',
    answer:
      'Yes, many customers make our Sleep CBN formula part of their nightly wind-down ritual. Start with one gummy 45 minutes before bed and adjust as needed.',
  },
  {
    id: 'slfaq-6',
    question: "WHAT'S THE DIFFERENCE BETWEEN CBN SLEEP GUMMIES AND REGULAR THC EDIBLES?",
    answer:
      'CBN (cannabinol) is specifically prized for nighttime calm without overwhelming psychoactivity, whereas standard THC edibles focus more broadly on euphoria or intensity.',
  },
  {
    id: 'slfaq-7',
    question: 'WILL CBN OR THC SLEEP GUMMIES SHOW UP ON A DRUG TEST?',
    answer:
      'If you are subject to workplace drug screening, choose our verified 0.0% THC Broad Spectrum Sleep options, though trace metabolites can occasionally trigger sensitive tests.',
  },
  {
    id: 'slfaq-8',
    question: 'CAN I TRAVEL WITH THESE PRODUCTS?',
    answer:
      'Yes, all products comply with the 2018 US Farm Bill domestically, though always review local laws when traveling across state or international borders.',
  },
  {
    id: 'slfaq-9',
    question: 'ARE YOUR PRODUCTS THIRD-PARTY LAB TESTED?',
    answer:
      'Every batch is verified by an independent ISO-17025 lab with full panel COAs available.',
  },
  {
    id: 'slfaq-10',
    question: 'HOW CAN I CONTACT CUSTOMER SUPPORT?',
    answer:
      'Reach us anytime at support@erthwellness.com or 1-888-804-3784 (Mon–Fri, 8am–4pm PST).',
  },
];

export const SHIPPING_FAQS: FaqItem[] = [
  {
    id: 'sfaq-1',
    question: 'WHERE DO YOU SHIP?',
    answer:
      'We ship across the United States directly from our California fulfillment center, adhering strictly to state-by-state agricultural and hemp compliance rules.',
  },
  {
    id: 'sfaq-2',
    question: "WHY CAN'T I ORDER CERTAIN PRODUCTS IN MY STATE?",
    answer:
      'Individual states maintain distinct regulations regarding specific hemp-derived cannabinoids or functional botanicals. Select your state below to verify product eligibility in your area.',
  },
  {
    id: 'sfaq-3',
    question: 'DO YOU OFFER FREE SHIPPING?',
    answer:
      'Yes! Every Subscribe & Save order ships completely free with zero minimums, and one-time orders over $59 automatically qualify for free ground shipping.',
  },
  {
    id: 'sfaq-4',
    question: 'HOW LONG WILL MY ORDER TAKE TO SHIP?',
    answer:
      'Orders placed before 1:00 PM PST Monday through Friday ship the very same business day. Weekend orders ship first thing Monday morning.',
  },
  {
    id: 'sfaq-5',
    question: 'HOW LONG WILL MY DELIVERY TAKE?',
    answer:
      'Standard USPS/UPS ground delivery typically arrives within 3 to 5 business days. Express 2-day shipping options are also available at checkout.',
  },
  {
    id: 'sfaq-6',
    question: 'WHICH CARRIERS DO YOU USE?',
    answer:
      'We partner primarily with USPS Priority Mail and UPS Ground to ensure reliable, trackable door-to-door delivery nationwide.',
  },
  {
    id: 'sfaq-7',
    question: 'IS THE PACKAGING DISCREET?',
    answer:
      '100% discreet. All orders arrive in plain kraft or white padded mailers with a neutral return address and no external product branding.',
  },
  {
    id: 'sfaq-8',
    question: 'HOW CAN I TRACK MY ORDER?',
    answer:
      'As soon as your label is printed, you will receive an automated email and SMS (if opted in) containing your live carrier tracking number.',
  },
  {
    id: 'sfaq-9',
    question: 'WHAT HAPPENS IF MY PACKAGE IS LOST OR STOLEN?',
    answer:
      'Reach out to support@erthwellness.com within 14 days of the expected delivery date and our team will coordinate a prompt replacement or resolution.',
  },
];

export const BLOG_TAGS = [
  'ALL',
  '1000 MG CBD VAPE JUICE',
  '1000 MG CBD VAPE OIL',
  '1000MG CBD VAPE',
  '1000MG CBD VAPE JUICE',
  'ABUSE',
  'ADDICTION',
  'SLEEP SCIENCE',
  'FUNCTIONAL MUSHROOMS',
];

export const BLOG_POSTS: BlogPostItem[] = [
  {
    id: 'blog-1',
    tag: '1000 MG CBD VAPE JUICE',
    readTime: '1 MIN READ',
    title: 'How To Read CBD Gummy Labels Before Making A Purchase',
    excerpt: 'CBD gummies are an easy way to add cannabidiol to your daily routine...',
    visualKey: 'sample-stress-orange',
    body: [
      'CBD gummies are one of the easiest ways to add consistent botanical wellness to your daily routine, yet not all supplement labels tell the full story at first glance.',
      'Start by checking the difference between total cannabinoids per pouch and milligrams per individual gummy. Next, verify whether the extract is Broad Spectrum (THC-Free), Full Spectrum (<0.3% Delta-9 THC), or Isolate.',
      'Finally, always look for a QR code or batch number linking directly to an ISO-accredited third-party Certificate of Analysis (COA) confirming purity and potency.',
    ],
  },
  {
    id: 'blog-2',
    tag: '1000 MG CBD VAPE OIL',
    readTime: '1 MIN READ',
    title: 'What Is The Difference Between Hemp Gummies And CBD Gummies?',
    excerpt: "If you've ever shopped for hemp or CBD products, you may have noticed...",
    visualKey: 'recover-strawberry',
    body: [
      "If you've ever browsed wellness shelves, you may have wondered why two nearly identical jars carry completely different names.",
      'Hemp seed gummies typically use cold-pressed hemp seed oil—rich in omega fatty acids, yet containing zero active cannabinoids like CBD, CBG, or CBN.',
      'CBD gummies are formulated with aerial hemp flower extract rich in beneficial cannabinoids and terpenes designed to support calm, recovery, and deeper sleep.',
    ],
  },
  {
    id: 'blog-3',
    tag: 'SLEEP SCIENCE',
    readTime: '1 MIN READ',
    title: 'THC-Free Sleep CBN Gummies Vs. Traditional Sleep Aids',
    excerpt: 'Getting enough sleep is not always easy. A stressful day, racing thoughts...',
    visualKey: 'sleep-blackberry',
    body: [
      'Quality rest sets the tone for your entire day, yet conventional over-the-counter sleep aids often leave people feeling foggy the next morning.',
      'CBN (cannabinol) works gently alongside soothing botanical terpenes to help calm evening restlessness without heavy next-day sedation.',
      'Pairing a consistent bedtime routine with a fast-acting THC-Free CBN gummy 45 minutes before lights out helps support deeper, uninterrupted rest.',
    ],
  },
  {
    id: 'blog-4',
    tag: 'SLEEP SCIENCE',
    readTime: '1 MIN READ',
    title: 'Sleep Gummies: Benefits, Ingredients, And How They Work',
    excerpt: "A good night's sleep isn't always easy to come by in a busy schedule...",
    visualKey: 'sleep-drops',
    body: [
      'Modern sleep gummies blend targeted minor cannabinoids like CBN with calming botanical extracts so your body can transition smoothly into rest.',
      'Understanding serving size, onset timing (usually 30 to 45 minutes), and ingredient transparency ensures you get reliable results night after night.',
    ],
  },
  {
    id: 'blog-5',
    tag: '1000MG CBD VAPE',
    readTime: '1 MIN READ',
    title: 'Do THC Sleep CBN Gummies Really Help You Sleep Better?',
    excerpt: "Getting a good night's sleep is not always easy. Stress, travel, and screens...",
    visualKey: 'sample-sleep-cbn',
    body: [
      'When CBN is paired with a gentle microdose of hemp-derived THC, many users report an easier time drifting off and staying asleep longer.',
      'As with any edible, start with a half serving on your first evening to discover your personal sweet spot.',
    ],
  },
  {
    id: 'blog-6',
    tag: 'FUNCTIONAL MUSHROOMS',
    readTime: '1 MIN READ',
    title: 'THC Gummies For Chronic Pain: What The Research Says',
    excerpt: 'Chronic discomfort can make ordinary parts of life feel harder than they should...',
    visualKey: 'stardust-greenapple',
    body: [
      'Emerging studies highlight how full-spectrum cannabinoids—especially CBG paired with CBD and low-dose THC—interact with the body’s endocannabinoid receptors to soothe daily aches.',
      'Combining targeted topicals like Arthridiol with daily recovery gummies creates a balanced inside-and-out approach.',
    ],
  },
  {
    id: 'blog-7',
    tag: 'FUNCTIONAL MUSHROOMS',
    readTime: '2 MIN READ',
    title: "Lion's Mane 10:1 Fruiting Body Extract: Focus Without Jitters",
    excerpt: "Why dual-extracted fruiting body Lion's Mane outperforms mycelium grain fillers...",
    visualKey: 'lions-mane',
    body: [
      "Not all Lion's Mane supplements are equal. Look for 100% fruiting body extracts standardized for beta-glucans rather than starch-heavy mycelium grown on oats.",
      "Taken mid-morning, Lion's Mane supports crisp focus, memory recall, and sustained creative energy without caffeine crashes.",
    ],
  },
  {
    id: 'blog-8',
    tag: 'ABUSE',
    readTime: '2 MIN READ',
    title: 'Microdosing Functional Mushrooms: Setting Intentions Safely',
    excerpt: 'How modern explorers integrate adaptogenic and functional blends responsibly...',
    visualKey: 'road-trip-orange',
    body: [
      'Consistency, measured dosing, and lab-verified purity are the cornerstones of any mindful functional mushroom routine.',
      'Road Trip gummies feature clear per-piece potency so you can tailor your experience comfortably.',
    ],
  },
  {
    id: 'blog-9',
    tag: 'ADDICTION',
    readTime: '2 MIN READ',
    title: 'Building Non-Habit-Forming Evening Wind-Down Rituals',
    excerpt: 'Practical breathwork, lighting habits, and clean botanicals for nightly calm...',
    visualKey: 'calm-tincture',
    body: [
      'Dimming overhead lights an hour before bed, putting phones away, and enjoying a warm herbal tea alongside THC-free CBN drops signals your nervous system to unwind naturally.',
    ],
  },
];

export const US_STATES = [
  'N/A',
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut',
  'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa',
  'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan',
  'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire',
  'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio',
  'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
  'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia',
  'Wisconsin', 'Wyoming',
];
