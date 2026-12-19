import { Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import FrameIllustration from '../products/FrameIllustration';
import { getProductById } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { formatINR } from '../../utils/priceCalculator';

export default function CartItem({ item }) {
  const { updateQty, removeItem } = useCart();
  const p = getProductById(item.productId);
  if (!p) return null;
  const rx = item.prescription;

  return (
    <div className="bg-white border border-hairline p-5 flex items-center gap-4">
      <Link to={`/product/${p.id}`} className="w-24 bg-studio p-2 border border-hairline shrink-0">
        <FrameIllustration product={p} color={item.color} />
      </Link>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-ink truncate">{p.name}</p>
        <p className="text-[11px] text-charcoal mt-0.5">{item.powerType} • {item.lensPkg} • Size {item.size}</p>
        {rx && (
          <p className="text-[11px] text-charcoal mt-0.5">
            Rx: {[rx.od && `R ${rx.od}`, rx.os && `L ${rx.os}`, rx.fileName && `file: ${rx.fileName}`].filter(Boolean).join(' • ')}
          </p>
        )}
        <div className="flex items-baseline gap-2 mt-2">
          <span className="text-sm font-bold text-ink">{formatINR(p.price + item.lensAddOn)}</span>
          <span className="text-xs text-muted line-through">{formatINR(p.originalPrice + item.lensAddOn)}</span>
        </div>
      </div>
      <div className="flex flex-col items-end gap-3">
        <button onClick={() => removeItem(item.id)} aria-label="Remove item" className="text-muted hover:text-ink"><Trash2 className="w-4 h-4" /></button>
        <div className="flex items-center border border-line">
          <button onClick={() => updateQty(item.id, -1)} aria-label="Decrease quantity" className="w-7 h-7 text-xs hover:bg-studio">-</button>
          <span className="w-6 text-center text-xs font-medium">{item.qty}</span>
          <button onClick={() => updateQty(item.id, 1)} aria-label="Increase quantity" className="w-7 h-7 text-xs hover:bg-studio">+</button>
        </div>
      </div>
    </div>
  );
}
