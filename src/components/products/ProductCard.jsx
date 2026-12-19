import { Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import FrameIllustration from './FrameIllustration';
import CompareButton from '../comparison/CompareButton';
import { useApp } from '../../context/AppContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatINR } from '../../utils/priceCalculator';

export default function ProductCard({ product: p }) {
  const navigate = useNavigate();
  const { getCardColor, setCardColor, showToast } = useApp();
  const wishlist = useWishlist();
  const activeCol = getCardColor(p);
  const wished = wishlist.has(p.id);
  const open = () => navigate(`/product/${p.id}`);

  const onWish = (e) => {
    e.stopPropagation();
    showToast(wishlist.toggle(p.id) ? 'Saved to wishlist' : 'Removed from wishlist');
  };

  return (
    <article className="product-card border border-hairline bg-white flex flex-col cursor-pointer group" onClick={open}>
      <div className="relative bg-studio aspect-[4/3.6] flex items-center justify-center px-6 py-8 overflow-hidden">
        <div className="w-full max-w-[260px] transition-transform duration-300 group-hover:scale-[1.03]">
          <FrameIllustration product={p} color={activeCol} />
        </div>
        <div className="card-actions absolute top-3 right-3">
          <button onClick={onWish} aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'} className="w-7 h-7 bg-white border border-line hover:border-ink flex items-center justify-center">
            <Heart className={`w-3.5 h-3.5 stroke-[1.5] text-ink ${wished ? 'fill-ink' : ''}`} />
          </button>
        </div>
        <div className="card-actions absolute bottom-3 left-3 right-3 flex items-center justify-end text-[10px] uppercase tracking-[0.08em] font-medium">
          <button onClick={(e) => { e.stopPropagation(); open(); }} className="px-2.5 py-1.5 bg-white border border-line hover:border-ink text-ink">
            Quick View
          </button>
        </div>
      </div>
      <div className="px-3.5 py-3 bg-white flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[12.5px] font-normal text-ink truncate">{p.name}</h3>
          <div className="flex items-center gap-1.5 shrink-0">
            {p.colors.map((col, i) => (
              <button
                key={col}
                onClick={(e) => { e.stopPropagation(); setCardColor(p.id, col); }}
                aria-label={`Colour ${p.colorNames?.[i] || col}`}
                className={`w-3.5 h-3.5 rounded-full ${col === activeCol ? 'ring-1 ring-ink ring-offset-1' : 'border border-gray-300'}`}
                style={{ backgroundColor: col }}
              />
            ))}
          </div>
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-[13px] font-semibold text-ink">{formatINR(p.price)}</span>
          <span className="text-[10.5px] text-muted line-through">{formatINR(p.originalPrice)}</span>
        </div>
        <div className="mt-1.5">
          <CompareButton product={p} />
        </div>
      </div>
    </article>
  );
}
