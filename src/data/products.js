export const CATEGORIES = [
  { id: 'phones',    label: 'Phones' },
  { id: 'audio',     label: 'Audio' },
  { id: 'computing', label: 'Computing' },
  { id: 'tv',        label: 'TV & Display' },
  { id: 'gaming',    label: 'Gaming' },
  { id: 'home',      label: 'Home' },
  { id: 'kitchen',   label: 'Kitchen' },
];

export const PRODUCTS = [
  // Phones
  { id: 'p01', category: 'phones', brand: 'Apple',   name: 'Apple iPhone 16 Pro, 256GB',       price: 1_650_000, photo: 'phone',    tag: { kind: 'new',      label: 'New' }, rating: 4.9, reviews: 31 },
  { id: 'p02', category: 'phones', brand: 'Apple',   name: 'Apple iPhone 15, 128GB',            price: 1_185_000, photo: 'phone',    tag: { kind: 'verified', label: 'Koda Verified' }, rating: 4.8, reviews: 84 },
  { id: 'p03', category: 'phones', brand: 'Samsung', name: 'Samsung Galaxy S24 Ultra, 256GB',   price: 1_420_000, photo: 'phone',    rating: 4.7, reviews: 52 },
  { id: 'p04', category: 'phones', brand: 'Samsung', name: 'Samsung Galaxy A55, 128GB',         price: 420_000,   photo: 'phone',    tag: { kind: 'sale', label: 'Sale' }, was: 467_000, rating: 4.5, reviews: 28 },
  { id: 'p05', category: 'phones', brand: 'Google',  name: 'Google Pixel 9 Pro, 256GB',         price: 1_290_000, photo: 'phone',    rating: 4.6, reviews: 19 },
  { id: 'p06', category: 'phones', brand: 'Tecno',   name: 'Tecno Phantom X2 Pro, 512GB',       price: 580_000,   photo: 'phone',    rating: 4.4, reviews: 36 },

  // Audio
  { id: 'a01', category: 'audio', brand: 'Sony',    name: 'Sony WH-1000XM5 Headphones',        price: 385_000, was: 450_000, photo: 'headphones', tag: { kind: 'sale', label: 'Sale' }, rating: 4.9, reviews: 118 },
  { id: 'a02', category: 'audio', brand: 'Apple',   name: 'Apple AirPods Pro 2',                price: 295_000, photo: 'earbuds',    tag: { kind: 'verified', label: 'Koda Verified' }, rating: 4.8, reviews: 92 },
  { id: 'a03', category: 'audio', brand: 'Bose',    name: 'Bose QuietComfort 45',               price: 340_000, photo: 'headphones', rating: 4.7, reviews: 67 },
  { id: 'a04', category: 'audio', brand: 'JBL',     name: 'JBL Flip 6 Portable Speaker',        price: 145_000, photo: 'speaker',    rating: 4.6, reviews: 143 },
  { id: 'a05', category: 'audio', brand: 'JBL',     name: 'JBL Charge 5 Waterproof Speaker',    price: 195_000, photo: 'speaker',    tag: { kind: 'new', label: 'New' }, rating: 4.8, reviews: 44 },
  { id: 'a06', category: 'audio', brand: 'Samsung', name: 'Samsung Galaxy Buds3 Pro',           price: 175_000, photo: 'earbuds',    rating: 4.5, reviews: 38 },

  // Computing
  { id: 'c01', category: 'computing', brand: 'Apple',   name: 'Apple MacBook Air 13", M3',      price: 2_450_000, photo: 'laptop',  tag: { kind: 'new', label: 'New' }, rating: 4.9, reviews: 57 },
  { id: 'c02', category: 'computing', brand: 'Apple',   name: 'Apple MacBook Pro 14", M4 Pro',  price: 3_800_000, photo: 'laptop',  rating: 5.0, reviews: 23 },
  { id: 'c03', category: 'computing', brand: 'Dell',    name: 'Dell XPS 15, Core Ultra 9',      price: 2_100_000, photo: 'laptop',  rating: 4.7, reviews: 31 },
  { id: 'c04', category: 'computing', brand: 'Apple',   name: 'Apple iPad Pro 11", M4',         price: 1_320_000, photo: 'tablet',  tag: { kind: 'verified', label: 'Koda Verified' }, rating: 4.8, reviews: 29 },
  { id: 'c05', category: 'computing', brand: 'Samsung', name: 'Samsung Galaxy Tab S10+',        price: 870_000,   photo: 'tablet',  rating: 4.6, reviews: 41 },
  { id: 'c06', category: 'computing', brand: 'Apple',   name: 'Apple Watch Series 10, 42mm',    price: 580_000,   photo: 'watch',   rating: 4.8, reviews: 62 },

  // TV
  { id: 't01', category: 'tv', brand: 'Samsung', name: 'Samsung 55" QLED 4K TV',               price: 920_000, photo: 'tv',  tag: { kind: 'verified', label: 'Koda Verified' }, rating: 4.7, reviews: 88 },
  { id: 't02', category: 'tv', brand: 'LG',      name: 'LG 65" OLED Evo C4',                   price: 1_750_000, photo: 'tv', tag: { kind: 'new', label: 'New' }, rating: 5.0, reviews: 14 },
  { id: 't03', category: 'tv', brand: 'Sony',    name: 'Sony 55" Bravia 7 Mini-LED 4K',        price: 1_380_000, photo: 'tv', rating: 4.8, reviews: 33 },
  { id: 't04', category: 'tv', brand: 'Samsung', name: 'Samsung 43" Crystal UHD 4K',           price: 480_000, was: 560_000, photo: 'tv', tag: { kind: 'sale', label: 'Sale' }, rating: 4.5, reviews: 71 },

  // Gaming
  { id: 'g01', category: 'gaming', brand: 'Sony',      name: 'Sony PlayStation 5 Slim',        price: 785_000, photo: 'gaming',  tag: { kind: 'verified', label: 'Koda Verified' }, rating: 4.9, reviews: 102 },
  { id: 'g02', category: 'gaming', brand: 'Microsoft', name: 'Microsoft Xbox Series X',        price: 695_000, photo: 'gaming',  rating: 4.7, reviews: 58 },
  { id: 'g03', category: 'gaming', brand: 'Nintendo',  name: 'Nintendo Switch OLED',           price: 480_000, photo: 'gaming',  rating: 4.8, reviews: 77 },

  // Home
  { id: 'h01', category: 'home', brand: 'Dyson',   name: 'Dyson V15 Detect Cordless Vacuum',   price: 680_000, photo: 'vacuum',  tag: { kind: 'new', label: 'New' }, rating: 4.9, reviews: 45 },
  { id: 'h02', category: 'home', brand: 'Dyson',   name: 'Dyson Purifier Hot+Cool',             price: 520_000, photo: 'fan',    rating: 4.7, reviews: 39 },
  { id: 'h03', category: 'home', brand: 'Philips', name: 'Philips Hue Starter Kit, E27',        price: 145_000, photo: 'bulb',   rating: 4.6, reviews: 84 },

  // Kitchen
  { id: 'k01', category: 'kitchen', brand: 'Kenwood',   name: 'Kenwood KMix Stand Mixer, 5L',  price: 178_000, photo: 'blender', tag: { kind: 'verified', label: 'Koda Verified' }, rating: 4.8, reviews: 56 },
  { id: 'k02', category: 'kitchen', brand: 'Nespresso', name: 'Nespresso Vertuo Next',          price: 165_000, photo: 'coffee',  rating: 4.7, reviews: 91 },
  { id: 'k03', category: 'kitchen', brand: 'Philips',   name: 'Philips Airfryer XL, 6.2L',     price: 135_000, was: 160_000, photo: 'airfryer', tag: { kind: 'sale', label: 'Sale' }, rating: 4.6, reviews: 123 },
];

export const BRANDS = [...new Set(PRODUCTS.map(p => p.brand))].sort();

export const PRICE_RANGES = [
  { id: 'under100', label: 'Under ₦100k',    min: 0,          max: 100_000 },
  { id: '100to500', label: '₦100k – ₦500k',  min: 100_000,    max: 500_000 },
  { id: '500to1m',  label: '₦500k – ₦1m',    min: 500_000,    max: 1_000_000 },
  { id: 'over1m',   label: 'Over ₦1m',        min: 1_000_000,  max: Infinity },
];

export function getProductsByCategory(cat) {
  return PRODUCTS.filter(p => p.category === cat);
}

export function getProduct(id) {
  return PRODUCTS.find(p => p.id === id);
}

export function searchProducts(query) {
  const q = query.toLowerCase();
  return PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q)
  );
}

export function getRelated(product, limit = 4) {
  return PRODUCTS
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}
