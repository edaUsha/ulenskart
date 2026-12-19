import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatINR } from '../../utils/priceCalculator';

export default function OrderConfirmation({ order }) {
  return (
    <div className="lg:col-span-12 bg-white rounded-xl border border-hairline py-16 px-6 text-center space-y-4">
      <div className="w-14 h-14 bg-navy text-white rounded-full flex items-center justify-center mx-auto"><Check className="w-7 h-7" /></div>
      <h2 className="font-serif text-3xl font-semibold text-ink">Order Placed Successfully</h2>
      <p className="text-sm text-charcoal">Order ID: <strong className="text-navy">{order.id}</strong></p>
      <p className="text-xs text-charcoal">{order.itemCount} item{order.itemCount === 1 ? '' : 's'} • {formatINR(order.totals.payable)} • {order.payment}</p>
      <p className="text-xs text-muted max-w-md mx-auto">
        Thank you for shopping with Lenskart. Your eyewear is being crafted and dispatched to {order.address.name}, pincode {order.address.pincode}.
        This is a prototype order: no payment was taken.
      </p>
      <Link to="/" className="inline-block mt-4 px-8 py-3 bg-ink text-white text-xs uppercase tracking-widest font-semibold hover:bg-charcoal transition">Return to Home</Link>
    </div>
  );
}
