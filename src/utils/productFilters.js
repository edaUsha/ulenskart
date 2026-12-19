import { FILTER_GROUPS } from '../data/filters';

export function filterProducts(products, { category, search = '', filters }) {
  const q = search.trim().toLowerCase();
  return products.filter((p) => {
    if (category && p.category !== category) return false;
    if (p.price > filters.maxPrice) return false;
    for (const g of FILTER_GROUPS) {
      const selected = filters[g.id];
      if (selected.length && !selected.includes(p[g.field])) return false;
    }
    if (q && !`${p.brand} ${p.name} ${p.category} ${p.shape}`.toLowerCase().includes(q)) return false;
    return true;
  });
}

export function sortProducts(list, sort) {
  const out = [...list];
  if (sort === 'price_asc') out.sort((a, b) => a.price - b.price);
  else if (sort === 'price_desc') out.sort((a, b) => b.price - a.price);
  else if (sort === 'bestseller') out.sort((a, b) => Number(b.bestseller) - Number(a.bestseller));
  else if (sort === 'newest') out.sort((a, b) => Number(b.isNew) - Number(a.isNew));
  return out;
}

export function countActiveFilters(filters, priceMax) {
  return FILTER_GROUPS.reduce((n, g) => n + filters[g.id].length, 0) + (filters.maxPrice < priceMax ? 1 : 0);
}

// Builds /products?category=..&gender=..&shape=.. links
export function catalogUrl({ category, gender, shape } = {}) {
  const p = new URLSearchParams();
  if (category) p.set('category', category);
  if (gender) p.set('gender', gender);
  if (shape) p.set('shape', shape);
  const s = p.toString();
  return s ? `/products?${s}` : '/products';
}
