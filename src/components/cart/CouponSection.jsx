import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useCart } from '../../context/CartContext';
import { COUPON_CODE } from '../../utils/priceCalculator';

export default function CouponSection() {
  const [code, setCode] = useState('');
  const { showToast } = useApp();
  const { couponApplied, applyCoupon, removeCoupon } = useCart();

  const apply = () => {
    if (applyCoupon(code)) { showToast('Coupon LENS500 applied (-₹500)'); setCode(''); }
    else showToast(`Use coupon code ${COUPON_CODE}`);
  };

  return (
    <div className="bg-white rounded-xl border border-hairline p-4 space-y-2">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-ink">Apply Coupon</p>
          <p className="text-[10px] text-muted">Try code LENS500 for ₹500 off</p>
        </div>
        {couponApplied && (
          <button onClick={() => { removeCoupon(); showToast('Coupon removed'); }} className="text-[10px] underline text-charcoal hover:text-ink">Remove</button>
        )}
      </div>
      {couponApplied ? (
        <p className="text-[11px] font-medium text-mint">LENS500 applied</p>
      ) : (
        <div className="flex gap-2">
          <input value={code} onChange={(e) => setCode(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && apply()} type="text" placeholder="Enter LENS500" aria-label="Coupon code" className="flex-1 px-3 py-1.5 border border-line rounded text-xs focus:border-ink focus:outline-none" />
          <button onClick={apply} className="px-3.5 py-1.5 bg-ink text-white text-[10px] uppercase tracking-wider font-semibold rounded">Apply</button>
        </div>
      )}
    </div>
  );
}
