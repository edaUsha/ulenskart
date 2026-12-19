import { useEffect, useMemo, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import ProductGrid from '../components/products/ProductGrid';
import ProductFilters from '../components/products/ProductFilters';
import SortDropdown from '../components/products/SortDropdown';
import CompareNavButton from '../components/comparison/CompareNavButton';
import CompareBar from '../components/comparison/CompareBar';
import { PRODUCTS } from '../data/products';
import { ALL_PRODUCTS_LABEL } from '../data/categories';
import { EMPTY_FILTERS, PRICE_MAX } from '../data/filters';
import { countActiveFilters, filterProducts, sortProducts } from '../utils/productFilters';
import { useApp } from '../context/AppContext';
import { useCompare } from '../context/CompareContext';

const presetFilters = (gender, shape) => ({ ...EMPTY_FILTERS, gender: gender ? [gender] : [], shape: shape ? [shape] : [] });

export default function Catalog() {
  const [params] = useSearchParams();
  const category = params.get('category');
  const gender = params.get('gender');
  const shape = params.get('shape');
  const { search, setSearch, showToast } = useApp();
  const { count: compareCount } = useCompare();

  const [filters, setFilters] = useState(() => presetFilters(gender, shape));
  const [sort, setSort] = useState('recommended');
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Re-seed filters whenever the user arrives via a different nav / shape / gender link.
  useEffect(() => { setFilters(presetFilters(gender, shape)); }, [category, gender, shape]);

  const products = useMemo(
    () => sortProducts(filterProducts(PRODUCTS, { category, search, filters }), sort),
    [category, search, filters, sort]
  );

  const applied = countActiveFilters(filters, PRICE_MAX);
  const heading = shape ? `${shape} Eyeglasses` : category || ALL_PRODUCTS_LABEL;
  const resetAll = () => { setFilters({ ...EMPTY_FILTERS }); setSearch(''); };

  return (
    <div className="flex-1">
      <div className={`max-w-[1440px] w-full mx-auto px-4 sm:px-8 pt-8 ${compareCount ? 'pb-32' : 'pb-16'}`}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-baseline gap-3 flex-wrap">
              <h1 className="font-serif text-[28px] sm:text-[34px] font-semibold leading-tight text-ink">{heading}</h1>
              <span className="text-[11px] font-normal text-muted">{products.length} items</span>
            </div>
            <p className="text-[10.5px] text-muted mt-1 tracking-wide">
              Eyewear / {category ? <>{category} / <span className="text-ink font-medium">{shape || category}</span></> : <span className="text-ink font-medium">{ALL_PRODUCTS_LABEL}</span>}
            </p>
            {search.trim() && (
              <p className="text-[11px] text-charcoal mt-1">
                Search: “{search.trim()}” <button onClick={() => setSearch('')} className="underline ml-1 hover:text-ink">clear</button>
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <SortDropdown value={sort} onChange={setSort} />
            <CompareNavButton />
            <button onClick={() => setDrawerOpen(true)} className="border border-ink/60 hover:border-ink px-3.5 py-2 text-left transition bg-white min-w-[116px]">
              <span className="flex items-center justify-between gap-2 text-[13px] font-medium text-ink">
                Filters <ChevronRight className="w-3.5 h-3.5 text-ink stroke-[1.6]" />
              </span>
              <span className="block text-[9.5px] uppercase tracking-[0.06em] text-muted mt-0.5">
                {applied ? `${applied} APPLIED` : 'NONE APPLIED'}
              </span>
            </button>
          </div>
        </div>

        <ProductGrid products={products} onReset={resetAll} />
      </div>

      <CompareBar />

      <ProductFilters
        open={drawerOpen}
        filters={filters}
        onApply={(f) => { setFilters(f); setDrawerOpen(false); showToast('Filters applied'); }}
        onReset={resetAll}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}
