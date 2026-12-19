import { createContext, useCallback, useContext, useMemo } from 'react';
import useLocalStorage from '../utils/useLocalStorage';
import { getBillTotals, COUPON_CODE } from '../utils/priceCalculator';

const CartContext = createContext(null);

// The original HTML starts with one pre-configured item in the cart; kept for fidelity.
const SEED_CART = [
  { id: 'seed-1', productId: 1, qty: 1, size: 'M', color: '#6B7280', powerType: 'Zero Power (BLU Screen)', lensPkg: 'BLU Screen Essential', lensAddOn: 0, prescription: null },
];

const sameLine = (a, b) =>
  a.productId === b.productId && a.size === b.size && a.color === b.color &&
  a.powerType === b.powerType && a.lensPkg === b.lensPkg && a.lensAddOn === b.lensAddOn &&
  JSON.stringify(a.prescription || null) === JSON.stringify(b.prescription || null);

export function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage('lk_cart', SEED_CART);
  const [couponApplied, setCouponApplied] = useLocalStorage('lk_coupon', false);

  const addItem = useCallback((config) => {
    setCart((prev) => {
      const existing = prev.find((l) => sameLine(l, config));
      if (existing) return prev.map((l) => (l.id === existing.id ? { ...l, qty: l.qty + 1 } : l));
      return [...prev, { qty: 1, prescription: null, ...config, id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}` }];
    });
  }, [setCart]);

  const updateQty = useCallback((id, delta) => {
    setCart((prev) => prev.map((l) => (l.id === id ? { ...l, qty: l.qty + delta } : l)).filter((l) => l.qty > 0));
  }, [setCart]);

  const removeItem = useCallback((id) => setCart((prev) => prev.filter((l) => l.id !== id)), [setCart]);

  const clear = useCallback(() => { setCart([]); setCouponApplied(false); }, [setCart, setCouponApplied]);

  const applyCoupon = useCallback((code) => {
    if (code.trim().toUpperCase() === COUPON_CODE) { setCouponApplied(true); return true; }
    return false;
  }, [setCouponApplied]);

  const removeCoupon = useCallback(() => setCouponApplied(false), [setCouponApplied]);

  const totals = useMemo(() => getBillTotals(cart, couponApplied), [cart, couponApplied]);
  const count = useMemo(() => cart.reduce((s, l) => s + l.qty, 0), [cart]);

  const value = { cart, count, totals, couponApplied, addItem, updateQty, removeItem, clear, applyCoupon, removeCoupon };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
