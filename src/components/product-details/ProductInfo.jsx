import { useState } from 'react';
import { CheckCircle2, Heart, RefreshCw, ShieldCheck, Truck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ColorSelector from './ColorSelector';
import SizeSelector from './SizeSelector';
import { useApp } from '../../context/AppContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { FRAME_ONLY } from '../../data/lensPackages';
import { formatINR } from '../../utils/priceCalculator';

function deliveryDate() {
  const d = new Date();
  d.setDate(d.getDate() + 5);
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
}

export default function ProductInfo({ product: p, color, size, onColorChange, onSizeChange }) {
  const navigate = useNavigate();
  const { showToast, setLensSession } = useApp();
  const { addItem } = useCart();
  const wishlist = useWishlist();
  const [pin, setPin] = useState('');
  const [pinResult, setPinResult] = useState(null); // { ok, msg }
  const wished = wishlist.has(p.id);
  const colorName = p.colorNames?.[p.colors.indexOf(color)] || 'Classic';

  const checkPin = () => {
    if (!/^[1-9]\d{5}$/.test(pin)) return setPinResult({ ok: false, msg: 'Enter a valid 6-digit pincode.' });
    setPinResult({ ok: true, msg: `Delivery to ${pin} by ${deliveryDate()} (simulated estimate).` });
  };

  const frameOnlyLine = { productId: p.id, size, color, ...FRAME_ONLY, prescription: null };
  const selectLenses = () => { setLensSession({ productId: p.id, color, size }); navigate('/lens-selection'); };
  const addToCart = () => { addItem(frameOnlyLine); showToast('Added to cart (frame only)'); };
  const buyNow = () => { addItem(frameOnlyLine); navigate('/checkout'); };

  const specs = [
    ['Brand', p.brand], ['Category', p.category], ['Shape', p.shape], ['Gender', p.gender],
    ['Age group', p.age], ['Fit', p.fit], ['Colour', colorName], ['Selected size', size],
  ];

  return (
    <div className="lg:col-span-5 flex flex-col gap-6">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-ink leading-tight">{p.name}</h1>
            <p className="text-[11px] uppercase tracking-[0.12em] text-charcoal mt-1.5">{p.subtitle}</p>
          </div>
          <button
            onClick={() => showToast(wishlist.toggle(p.id) ? 'Saved to wishlist' : 'Removed from wishlist')}
            aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
            className="p-2 text-ink hover:text-charcoal transition"
          >
            <Heart className={`w-5 h-5 stroke-[1.5] ${wished ? 'fill-ink' : ''}`} />
          </button>
        </div>
        <div className="flex items-baseline gap-2.5 mt-5">
          <span className="text-2xl font-bold text-ink">{formatINR(p.price)}</span>
          <span className="text-xs text-muted line-through">{formatINR(p.originalPrice)}</span>
        </div>
        <p className="text-[10px] uppercase tracking-[0.1em] text-navy font-semibold mt-1">WITH FREE BLU SCREEN LENSES</p>
      </div>

      <ColorSelector product={p} color={color} onChange={onColorChange} />
      <SizeSelector size={size} onChange={onSizeChange} />

      <div className="grid grid-cols-3 gap-3 border-t border-b border-hairline py-4 text-center text-[10px] text-charcoal">
        <div className="flex flex-col items-center gap-1"><RefreshCw className="w-4 h-4 text-ink stroke-[1.4]" /><span>14 days exchange</span></div>
        <div className="flex flex-col items-center gap-1"><CheckCircle2 className="w-4 h-4 text-ink stroke-[1.4]" /><span>Easy returns</span></div>
        <div className="flex flex-col items-center gap-1"><ShieldCheck className="w-4 h-4 text-ink stroke-[1.4]" /><span>365 days warranty</span></div>
      </div>

      <div>
        <p className="text-xs font-medium text-ink mb-2 flex items-center gap-1.5"><Truck className="w-3.5 h-3.5" /> Delivery details</p>
        <div className="flex gap-2 max-w-sm">
          <input
            value={pin}
            onChange={(e) => { setPin(e.target.value.replace(/\D/g, '').slice(0, 6)); setPinResult(null); }}
            onKeyDown={(e) => e.key === 'Enter' && checkPin()}
            inputMode="numeric" placeholder="Enter pincode" aria-label="Pincode"
            className="flex-1 px-3 py-2.5 border border-line text-xs focus:border-ink focus:outline-none"
          />
          <button onClick={checkPin} className="px-4 py-2.5 border border-ink text-ink text-[10px] uppercase tracking-[0.1em] font-semibold hover:bg-studio transition">Check</button>
        </div>
        {pinResult && <p className={`text-[11px] mt-1.5 ${pinResult.ok ? 'text-mint' : 'text-red-600'}`}>{pinResult.msg}</p>}
      </div>

      <div>
        <p className="text-xs font-medium text-ink mb-2">Product specifications</p>
        <dl className="grid grid-cols-2 gap-x-6 text-[11px] border-t border-hairline">
          {specs.map(([k, v]) => (
            <div key={k} className="flex justify-between py-1.5 border-b border-hairline">
              <dt className="text-charcoal">{k}</dt><dd className="font-medium text-ink text-right">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="space-y-2.5">
        <button onClick={selectLenses} className="w-full py-4 bg-ink text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-charcoal transition">
          SELECT LENSES
        </button>
        <div className="grid grid-cols-2 gap-2.5">
          <button onClick={addToCart} className="py-3.5 border border-ink text-ink text-[11px] uppercase tracking-[0.12em] font-semibold hover:bg-studio transition">Add to Cart</button>
          <button onClick={buyNow} className="py-3.5 border border-ink text-ink text-[11px] uppercase tracking-[0.12em] font-semibold hover:bg-studio transition">Buy Now</button>
        </div>
        <p className="text-[10px] text-muted">Add to Cart / Buy Now add the frame only. Use Select Lenses to add lenses.</p>
      </div>
    </div>
  );
}
