import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { catalogUrl } from '../../utils/productFilters';

export default function TrendingSection() {
  return (
    <section className="w-full bg-[#3A3D40] text-white my-4">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 py-16 sm:py-24 flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
        <div className="max-w-md">
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
            What's<br /><em className="italic font-normal">Trending?</em>
          </h2>
          <p className="text-xs sm:text-sm text-white/75 mt-4 leading-relaxed">
            Find your style inspiration with the latest looks in eyewear fashion. Bold tints, sculptural acetate, and feather-light titanium.
          </p>
        </div>
        <Link to={catalogUrl({ category: 'Sunglasses' })} className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] font-medium text-white border-b border-white/60 pb-1 hover:border-white transition">
          EXPLORE STATEMENT SUNGLASSES <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
}
