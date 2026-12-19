import { ArrowRight, ChevronRight, Info } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import CartItem from '../components/cart/CartItem';
import BillDetails from '../components/cart/BillDetails';
import CouponSection from '../components/cart/CouponSection';
import { useCart } from '../context/CartContext';
import { useApp } from '../context/AppContext';
import { catalogUrl } from '../utils/productFilters';

export default function Cart() {
  const { cart, totals, couponApplied } = useCart();
  const { showToast } = useApp();
  const navigate = useNavigate();

  return (
    <div className="flex-1 bg-[#FAFAFA]">
      <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">Shopping Cart</h1>
          <Link to={catalogUrl()} className="text-xs underline text-charcoal hover:text-ink">Continue Shopping</Link>
        </div>

        {!cart.length ? (
          <div className="bg-white border border-hairline p-12 text-center">
            <p className="font-serif text-xl text-ink">Your cart is empty</p>
            <Link to={catalogUrl()} className="inline-block mt-4 px-6 py-2.5 bg-ink text-white text-xs uppercase tracking-widest">Explore Eyewear</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              {cart.map((item) => <CartItem key={item.id} item={item} />)}
            </div>

            <div className="lg:col-span-5 space-y-4">
              <BillDetails totals={totals} couponApplied={couponApplied} />

              <div className="bg-goldbg border border-goldborder rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between"><span className="text-xs font-bold text-ink">Gold Max Membership added</span><Info className="w-4 h-4 text-ink" /></div>
                <p className="text-[11px] text-charcoal">Add 2nd Pair for Free. Buy 1 Get 1 Free applied + 10% cashback (sent 14 days after delivery).</p>
                <Link to={catalogUrl({ category: 'Eyeglasses' })} className="pt-2 border-t border-goldborder/70 w-full flex items-center justify-between text-xs font-semibold text-ink">
                  <span>Choose Now</span><ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <CouponSection />

              <button
                onClick={() => showToast('Insurance benefits are not available in this prototype')}
                className="w-full bg-white rounded-xl border border-hairline p-4 flex items-center justify-between text-left"
              >
                <div><p className="text-xs font-semibold text-ink">Apply Insurance</p><p className="text-[10px] text-muted">Tap to view your benefits</p></div>
                <ArrowRight className="w-4 h-4 text-ink" />
              </button>

              <button onClick={() => navigate('/checkout')} className="w-full py-4 bg-ink text-white rounded-full text-sm font-semibold hover:bg-charcoal transition flex items-center justify-center gap-1">
                Proceed To Checkout <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
