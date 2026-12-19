import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { GENDER_CARDS, WE_SEE_DESCRIPTION, WE_SEE_TABS } from '../../data/categories';
import { catalogUrl } from '../../utils/productFilters';

export default function CategorySection() {
  const [tab, setTab] = useState('Eyeglasses');
  const navigate = useNavigate();

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14">
      <p className="text-[10px] uppercase tracking-[0.14em] text-muted mb-1">Categories</p>
      <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink mb-6">
        We <em className="italic font-medium">See</em> You
      </h2>

      <div className="flex items-center gap-6 sm:gap-8 border-b border-hairline mb-8 overflow-x-auto text-[13px]">
        {WE_SEE_TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`pb-3 border-b-2 whitespace-nowrap ${tab === t ? 'border-ink font-medium text-ink' : 'border-transparent text-muted hover:text-ink'}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div
          className="lg:col-span-7 bg-[#E9E4DE] aspect-[16/10] relative overflow-hidden flex items-center justify-center p-8 cursor-pointer group"
          onClick={() => navigate(catalogUrl({ category: 'Eyeglasses' }))}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent" />
          <div className="relative z-10 w-3/4 max-w-md transition-transform duration-500 group-hover:scale-105">
            <svg viewBox="0 0 280 130" className="w-full h-auto" fill="none">
              <ellipse cx="145" cy="107" rx="102" ry="6" fill="#000" opacity="0.08" />
              <path d="M36 47 L152 34 C166 32 174 35 182 43" stroke="#1F1D1A" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
              <path d="M170 53 L248 39 C260 37 267 40 272 48" stroke="#1F1D1A" strokeWidth="6.5" strokeLinecap="round" />
              <path d="M30 46 Q30 42 36 42 L84 44 Q90 45 90 52 L87 82 Q86 90 77 90 L41 87 Q32 85 31 76 Z" fill="rgba(255,255,255,0.45)" stroke="#111" strokeWidth="6" />
              <path d="M104 46 Q104 41 112 41 L167 44 Q173 45 173 53 L169 89 Q168 98 156 97 L115 93 Q105 91 104 81 Z" fill="rgba(255,255,255,0.45)" stroke="#111" strokeWidth="7" />
              <path d="M89 54 C95 47, 100 47, 105 55" stroke="#111" strokeWidth="5.5" strokeLinecap="round" />
            </svg>
          </div>
          <span className="absolute bottom-4 left-5 text-[10px] uppercase tracking-[0.16em] text-ink/70 font-medium">Signature Editorial Series</span>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-muted">Collection</p>
            <h3 className="font-serif text-3xl font-semibold text-ink mt-1">{tab}</h3>
            <p className="text-xs text-charcoal leading-relaxed mt-2 max-w-sm">{WE_SEE_DESCRIPTION}</p>
            <Link to={catalogUrl()} className="mt-4 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] font-semibold text-ink border-b border-ink pb-0.5 hover:text-charcoal">
              EXPLORE ALL <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-2">
            {GENDER_CARDS.map((c) => (
              <Link key={c.label} to={catalogUrl(c.params)} className="group">
                <div className={`${c.bg} aspect-square border border-hairline flex items-center justify-center p-2.5 group-hover:border-ink transition`}>
                  <span className="font-serif italic text-lg text-ink">{c.label}</span>
                </div>
                <p className="text-[10px] uppercase tracking-wider text-charcoal mt-1.5">{c.caption}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
