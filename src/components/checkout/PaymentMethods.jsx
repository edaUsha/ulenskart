import { PAYMENT_OPTIONS } from '../../utils/checkoutConfig';
import { formatINR } from '../../utils/priceCalculator';

export default function PaymentMethods({ method, onChange, payable, onPay }) {
  return (
    <div className="lg:col-span-7 bg-white rounded-xl border border-hairline p-6 space-y-4">
      <h3 className="text-sm font-bold text-navy">Select Payment Method</h3>
      {PAYMENT_OPTIONS.map((opt) => (
        <label key={opt} className={`flex items-center gap-3 p-3.5 border rounded-lg cursor-pointer text-xs ${method === opt ? 'border-navy' : 'border-line'}`}>
          <input type="radio" name="pay" checked={method === opt} onChange={() => onChange(opt)} className="accent-[#000042]" /> {opt}
        </label>
      ))}
      <p className="text-[11px] text-muted">
        Payment is simulated for this prototype. No real payment is processed and no card or bank details are collected or stored.
      </p>
      <button onClick={onPay} className="w-full py-3.5 bg-navy text-white rounded-lg text-xs font-semibold hover:opacity-90 transition">
        Pay {formatINR(payable)} &amp; Place Order
      </button>
    </div>
  );
}
