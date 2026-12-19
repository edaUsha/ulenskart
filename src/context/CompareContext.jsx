import { createContext, useCallback, useContext, useMemo } from 'react';
import useLocalStorage from '../utils/useLocalStorage';
import { getProductById } from '../data/products';

export const MAX_COMPARE = 3;
export const MIN_COMPARE = 2;

const CompareContext = createContext(null);

export function CompareProvider({ children }) {
  const [storedIds, setStoredIds] = useLocalStorage('lk_compare', []);

  // Sanitise whatever is in localStorage: known products only, no duplicates,
  // one category (the first product's), maximum 3.
  const products = useMemo(() => {
    const seen = new Set();
    const list = [];
    for (const id of Array.isArray(storedIds) ? storedIds : []) {
      const p = getProductById(id);
      if (p && !seen.has(p.id)) { seen.add(p.id); list.push(p); }
    }
    const category = list[0]?.category;
    return list.filter((p) => p.category === category).slice(0, MAX_COMPARE);
  }, [storedIds]);

  const ids = useMemo(() => products.map((p) => p.id), [products]);
  const category = products[0]?.category || null; // resets automatically when the list is empty

  const has = useCallback((id) => ids.includes(id), [ids]);

  // Returns { ok, message } so callers can show the validation message.
  const add = useCallback((id) => {
    const p = getProductById(id);
    if (!p) return { ok: false, message: 'Product not found' };
    if (ids.includes(p.id)) return { ok: false, message: 'Already added to compare' };
    if (ids.length >= MAX_COMPARE) return { ok: false, message: `You can compare up to ${MAX_COMPARE} products` };
    if (category && p.category !== category) {
      return { ok: false, message: `Only ${category} can be compared together. Remove your selection to compare ${p.category}` };
    }
    setStoredIds([...ids, p.id]);
    return { ok: true, message: `Added to compare (${ids.length + 1}/${MAX_COMPARE})` };
  }, [ids, category, setStoredIds]);

  const remove = useCallback((id) => setStoredIds(ids.filter((x) => x !== id)), [ids, setStoredIds]);
  const clear = useCallback(() => setStoredIds([]), [setStoredIds]);

  const value = {
    products, ids, count: ids.length, category, max: MAX_COMPARE,
    canCompare: ids.length >= MIN_COMPARE, has, add, remove, clear,
  };
  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export const useCompare = () => useContext(CompareContext);
