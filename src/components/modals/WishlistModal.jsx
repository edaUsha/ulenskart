import { X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import FrameIllustration from '../products/FrameIllustration';
import { useApp } from '../../context/AppContext';
import { useWishlist } from '../../context/WishlistContext';
import { getProductById } from '../../data/products';
import { formatINR } from '../../utils/priceCalculator';

export default function WishlistModal() {
  const { closeModal, getCardColor } = useApp();
  const { ids, remove } = useWishlist();
  const navigate = useNavigate();
  const products = ids.map(getProductById).filter(Boolean);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40" onMouseDown={(e) => e.target === e.currentTarget && closeModal()}>
      <div className="bg-white w-full max-w-md border border-line" role="dialog" aria-modal="true" aria-label="Wishlist">
        <div className="px-6 py-4 border-b border-hairline flex items-center justify-between">
          <h3 className="font-serif text-xl font-semibold text-ink">Wishlist</h3>
          <button onClick={closeModal} aria-label="Close" className="p-1 text-ink hover:text-charcoal"><X className="w-5 h-5 stroke-[1.4]" /></button>
        </div>
        <div className="p-6 max-h-80 overflow-y-auto space-y-3">
          {products.length ? products.map((p) => (
            <div key={p.id} className="flex items-center justify-between gap-3 border-b border-hairline pb-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-16 bg-studio p-1 border border-hairline shrink-0"><FrameIllustration product={p} color={getCardColor(p)} /></div>
                <div className="min-w-0"><p className="text-xs font-medium truncate">{p.name}</p><p className="text-xs font-bold">{formatINR(p.price)}</p></div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => { closeModal(); navigate(`/product/${p.id}`); }} className="px-3 py-1 bg-ink text-white text-[10px] uppercase">View</button>
                <button onClick={() => remove(p.id)} aria-label="Remove from wishlist" className="p-1 text-muted hover:text-ink"><X className="w-4 h-4" /></button>
              </div>
            </div>
          )) : <p className="text-xs text-charcoal text-center py-6">Your wishlist is empty.</p>}
        </div>
      </div>
    </div>
  );
}
