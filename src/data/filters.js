export const PRICE_MIN = 800;
export const PRICE_MAX = 5000;
export const PRICE_STEP = 100;

// Only filter groups backed by real product fields are exposed.
export const FILTER_GROUPS = [
  { id: 'gender', label: 'Gender', field: 'gender', options: ['Kids', 'Men', 'Women'] },
  { id: 'shape', label: 'Shape & Style', field: 'shape', options: ['Square', 'Rectangle', 'Round', 'Cat-Eye', 'Aviator', 'Clubmaster'] },
  { id: 'age', label: 'Age', field: 'age', options: ['8-12 yrs', 'Adults'] },
  { id: 'fit', label: 'Frame Size', field: 'fit', options: ['S', 'M', 'L', 'XL'] },
  { id: 'brand', label: 'Brand', field: 'brand', options: ['Lenskart Hustlr', 'Hooper Kids', 'Vincent Chase', 'John Jacobs', 'Aqualens'] },
];

export const EMPTY_FILTERS = { maxPrice: PRICE_MAX, gender: [], shape: [], age: [], fit: [], brand: [] };

export const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended (Default)', short: 'RECOMMENDED' },
  { value: 'bestseller', label: 'Popularity (Bestsellers)', short: 'BESTSELLERS' },
  { value: 'newest', label: 'New Arrivals', short: 'NEW ARRIVALS' },
  { value: 'price_asc', label: 'Price: Low to High', short: 'PRICE: LOW TO HIGH' },
  { value: 'price_desc', label: 'Price: High to Low', short: 'PRICE: HIGH TO LOW' },
];
