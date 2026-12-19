import { ArrowRight, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { catalogUrl } from '../../utils/productFilters';

// Promotional offer sections. Copy is taken from the Gold Max card and coupon box in the original cart view.
export default function HomeSections() {
  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-8 pb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-goldbg border border-goldborder p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-between">
              <p className="text-[10px] uppercase tracking-[0.14em] text-charcoal">Membership</p>
              <Info className="w-4 h-4 text-ink" />
            </div>
            <h3 className="font-serif text-2xl font-semibold text-ink mt-1">Gold Max</h3>
            <p className="text-xs text-charcoal mt-2 leading-relaxed max-w-md">
              Add 2nd Pair for Free. Buy 1 Get 1 Free applied + 10% cashback (sent 14 days after delivery).
            </p>
          </div>
          <Link to={catalogUrl({ category: 'Eyeglasses' })} className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] font-semibold text-ink border-b border-ink pb-0.5 self-start">
            CHOOSE NOW <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="bg-[#EEF4FF] border border-[#D4E3FF] p-6 flex flex-col justify-between gap-5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-charcoal">Offer</p>
            <h3 className="font-serif text-2xl font-semibold text-navy mt-1">₹500 off with LENS500</h3>
            <p className="text-xs text-charcoal mt-2 leading-relaxed max-w-md">
              Apply code LENS500 in your cart to save ₹500 on any pair.
            </p>
          </div>
          <Link to={catalogUrl()} className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] font-semibold text-navy border-b border-navy pb-0.5 self-start">
            SHOP NOW <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </section>
  );
}
