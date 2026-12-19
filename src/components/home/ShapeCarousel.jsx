import { Link } from 'react-router-dom';
import { SHAPES } from '../../data/categories';
import { catalogUrl } from '../../utils/productFilters';

function ShapeIcon({ shape }) {
  const r = shape === 'Square' ? 3 : 6;
  return (
    <svg viewBox="0 0 120 44" className="w-full h-auto text-ink" fill="none" stroke="currentColor" strokeWidth="2.4">
      {shape === 'Round' ? (
        <><circle cx="34" cy="22" r="16" /><circle cx="86" cy="22" r="16" /><path d="M50 22h20" /></>
      ) : shape === 'Aviator' ? (
        <>
          <path d="M16 14 C16 8, 52 8, 52 22 C52 34, 38 38, 28 36 C18 34, 15 24, 16 14 Z" />
          <path d="M68 14 C68 8, 104 8, 104 22 C104 34, 90 38, 80 36 C70 34, 67 24, 68 14 Z" />
          <path d="M50 14h20" /><path d="M52 22h16" />
        </>
      ) : (
        <><rect x="14" y="10" width="38" height="24" rx={r} /><rect x="68" y="10" width="38" height="24" rx={r} /><path d="M52 20h16" /></>
      )}
    </svg>
  );
}

export default function ShapeCarousel() {
  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14">
      <p className="text-[10px] uppercase tracking-[0.14em] text-muted mb-1">Silhouette Guide</p>
      <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink mb-5">Find your shape</h2>

      <div className="flex items-center gap-6 border-b border-hairline mb-6 text-[13px]">
        <button className="pb-2.5 border-b-2 border-ink font-medium text-ink">Eyeglasses</button>
        <Link to={catalogUrl({ category: 'Sunglasses' })} className="pb-2.5 border-b-2 border-transparent text-muted hover:text-ink">Sunglasses</Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {SHAPES.map((shape) => (
          <Link key={shape} to={catalogUrl({ category: 'Eyeglasses', shape })} className="group text-left">
            <div className="bg-studio border border-hairline aspect-[4/3] flex items-center justify-center p-3 group-hover:border-ink transition">
              <ShapeIcon shape={shape} />
            </div>
            <p className="text-[11px] text-charcoal group-hover:text-ink mt-1.5 font-medium">{shape}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
