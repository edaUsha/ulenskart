import { getProductById } from '../data/products';

export const FITTING_FEE = 199;
export const COUPON_CODE = 'LENS500';
export const COUPON_AMOUNT = 500;
export const CASHBACK_DISPLAY = 220; // shown on checkout banner in the original design

export const formatINR = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

export function getBillTotals(cart, couponApplied) {
  const lines = cart
    .map((item) => ({ item, product: getProductById(item.productId) }))
    .filter((l) => l.product);

  const itemTotal = lines.reduce((s, { item, product }) => s + (product.originalPrice + item.lensAddOn) * item.qty, 0);
  const saleTotal = lines.reduce((s, { item, product }) => s + (product.price + item.lensAddOn) * item.qty, 0);
  const baseDiscount = itemTotal - saleTotal;
  const couponDiscount = couponApplied ? Math.min(COUPON_AMOUNT, saleTotal) : 0;
  const fittingFee = lines.length ? FITTING_FEE : 0;
  const totalDiscount = baseDiscount + couponDiscount;
  const payable = Math.max(0, itemTotal - totalDiscount + fittingFee);

  return { itemTotal, saleTotal, baseDiscount, couponDiscount, totalDiscount, fittingFee, payable };
}
