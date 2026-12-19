import { CASHBACK_DISPLAY, formatINR } from '../../utils/priceCalculator';

// variant="cart" (grey/mint look) or variant="checkout" (navy/blue look), as in the original design.
export default function BillDetails({ totals: t, variant = 'cart', couponApplied = false, children }) {
  const checkout = variant === 'checkout';
  return (
    <div className="space-y-3">
      <h2 className={`text-base ${checkout ? 'font-bold text-navy' : 'font-semibold text-ink'}`}>Bill Details</h2>
      {checkout && (
        <div className="bg-[#EEF4FF] border border-[#D4E3FF] rounded-lg px-4 py-2.5 text-[11px] font-medium text-[#1D4ED8]">
          {formatINR(t.totalDiscount)} saved + ₹{CASHBACK_DISPLAY} cashback on this order
        </div>
      )}
      <div className="bg-white rounded-xl border border-hairline p-5 space-y-3 text-xs">
        <div className="flex justify-between text-charcoal"><span>Total item price</span><span className="font-medium text-ink">{formatINR(t.itemTotal)}</span></div>
        <div className={`flex justify-between text-charcoal ${checkout ? '' : 'border-t border-dashed border-hairline pt-2.5'}`}>
          <span>Total discount</span>
          <span className={`font-medium ${checkout ? 'text-[#1D4ED8]' : 'text-mint'}`}>-{formatINR(t.totalDiscount)}</span>
        </div>
        {couponApplied && t.couponDiscount > 0 && (
          <div className="flex justify-between text-charcoal text-[11px]"><span>incl. coupon LENS500</span><span>-{formatINR(t.couponDiscount)}</span></div>
        )}
        <div className={`flex justify-between text-charcoal ${checkout ? '' : 'border-t border-dashed border-hairline pt-2.5'}`}>
          <span>Fitting Fee</span><span className="font-medium text-ink">{formatINR(t.fittingFee)}</span>
        </div>
        <div className={`flex justify-between font-bold text-sm border-t border-hairline pt-3 ${checkout ? 'text-navy' : 'text-ink'}`}>
          <span>Total payable</span><span>{formatINR(t.payable)}</span>
        </div>
      </div>
      {children}
    </div>
  );
}
