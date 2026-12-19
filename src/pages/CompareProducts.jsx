import { Link } from 'react-router-dom';
import ComparisonTable from '../components/comparison/ComparisonTable';
import { useApp } from '../context/AppContext';
import { useCart } from '../context/CartContext';
import { useCompare, MIN_COMPARE } from '../context/CompareContext';
import { FRAME_ONLY } from '../data/lensPackages';
import { catalogUrl } from '../utils/productFilters';

export default function CompareProducts() {
  const { products, count, max, category, remove, clear } = useCompare();
  const { addItem } = useCart();
  const { showToast, getCardColor } = useApp();

  // Reuses the existing cart: same "frame only" line the product page's Add to Cart creates.
  const addToCart = (p) => {
    addItem({ productId: p.id, size: 'M', color: getCardColor(p), ...FRAME_ONLY, prescription: null });
    showToast('Added to cart (frame only)');
  };

  return (
    <div className="flex-1 bg-[#FAFAFA]">
      <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">Compare Products</h1>
            {count > 0 && <p className="text-[11px] text-muted mt-1">{category} • {count} of {max} selected</p>}
          </div>
          <div className="flex items-center gap-4 text-xs">
            <Link to={catalogUrl(category ? { category } : {})} className="underline text-charcoal hover:text-ink">
              {count ? 'Add more products' : 'Continue Shopping'}
            </Link>
            {count > 0 && <button onClick={clear} className="underline text-charcoal hover:text-ink">Clear all</button>}
          </div>
        </div>

        {count === 0 ? (
          <div className="bg-white border border-hairline p-12 text-center">
            <p className="font-serif text-xl text-ink">No products selected to compare</p>
            <p className="text-xs text-charcoal mt-1.5">Choose “Add to Compare” on 2 or 3 products from the same category.</p>
            <Link to={catalogUrl()} className="inline-block mt-5 px-6 py-2.5 bg-ink text-white text-xs uppercase tracking-widest">Explore Eyewear</Link>
          </div>
        ) : (
          <>
            {count < MIN_COMPARE && (
              <div className="mb-4 bg-goldbg border border-goldborder px-4 py-3 text-xs text-ink">
                Add at least {MIN_COMPARE - count} more {category} product to compare side by side.{' '}
                <Link to={catalogUrl({ category })} className="underline font-medium">Browse {category}</Link>
              </div>
            )}
            <ComparisonTable products={products} onRemove={remove} onAddToCart={addToCart} />
          </>
        )}
      </div>
    </div>
  );
}
