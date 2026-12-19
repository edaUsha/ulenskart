import ProductCard from './ProductCard';

export default function ProductGrid({ products, onReset }) {
  if (!products.length) {
    return (
      <div className="border border-hairline py-20 px-6 text-center bg-studio/40 mt-4">
        <p className="font-serif text-xl text-ink">No frames match your selection</p>
        <p className="text-xs text-charcoal mt-1.5">Try clearing a filter or searching a different frame style.</p>
        <button onClick={onReset} className="mt-5 px-6 py-2.5 bg-ink text-white text-[11px] uppercase tracking-[0.1em] font-medium hover:bg-charcoal transition">
          Reset All Filters
        </button>
      </div>
    );
  }
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </section>
  );
}
