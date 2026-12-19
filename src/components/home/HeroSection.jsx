import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { catalogUrl } from '../../utils/productFilters';

export default function HeroSection() {
  return (
    <section className="relative w-full h-[78vh] min-h-[480px] max-h-[680px] bg-black overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-br from-[#2a1f16] via-[#0d0d0d] to-black" />
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 52% 38%, rgba(255,255,255,0.28) 0%, transparent 55%)' }} />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-12 flex flex-col items-center justify-between h-full py-12">
        <div />
        <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-6 text-center items-center">
          {['THE', 'IDEA', 'OF', 'TIMELESSNESS'].map((w) => (
            <span key={w} className="text-white/95 text-xs sm:text-sm tracking-[0.28em] font-medium uppercase">{w}</span>
          ))}
        </div>

        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/15 pt-5">
          <Link to={catalogUrl()} className="text-white text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-medium hover:text-white/75 transition flex items-center gap-2">
            EXPLORE COLLECTION <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <div className="flex items-center gap-4 text-white/90 text-xs tracking-[0.2em] uppercase">
            <span className="font-semibold">JOHN JACOBS</span>
            <span className="h-4 w-px bg-white/30" />
            <span className="font-serif italic text-base tracking-normal">Lenskart</span>
          </div>
          <Link to={catalogUrl({ category: 'Sunglasses' })} className="px-2.5 py-1 border border-white/30 text-white text-[9px] uppercase tracking-widest hover:bg-white hover:text-black transition">
            Shop
          </Link>
        </div>
      </div>
    </section>
  );
}
