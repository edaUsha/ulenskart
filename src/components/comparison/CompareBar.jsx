import { X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import FrameIllustration from '../products/FrameIllustration';
import { useApp } from '../../context/AppContext';
import { useCompare, MIN_COMPARE } from '../../context/CompareContext';

// Sticky bar listing the current selection. Hidden when nothing is selected.
export default function CompareBar() {
  const { products, count, max, category, canCompare, remove, clear } = useCompare();
  const { getCardColor } = useApp();
  const navigate = useNavigate();
  if (!count) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-30 bg-white border-t border-ink shadow-[0_-4px_16px_rgba(0,0,0,0.06)]" role="region" aria-label="Compare selection">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-3 flex flex-wrap items-center gap-x-5 gap-y-2">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-ink">Compare {category} <span className="font-normal text-muted">({count}/{max})</span></p>
          <p className="text-[10px] text-muted">
            {canCompare ? 'Ready to compare' : `Add at least ${MIN_COMPARE - count} more ${category}`} • same category only
          </p>
        </div>

        <ul className="flex items-center gap-2.5 flex-1 min-w-[140px]">
          {products.map((p) => (
            <li key={p.id} className="relative w-16 h-11 bg-studio border border-hairline p-1 shrink-0" title={p.name}>
              <FrameIllustration product={p} color={getCardColor(p)} className="w-full h-full" />
              <button
                onClick={() => remove(p.id)}
                aria-label={`Remove ${p.name} from compare`}
                className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-ink text-white rounded-full flex items-center justify-center"
              >
                <X className="w-2.5 h-2.5" />
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 ml-auto">
          <button onClick={clear} className="px-3 py-2 text-[10px] uppercase tracking-[0.1em] text-charcoal hover:text-ink underline">Clear</button>
          <button
            onClick={() => navigate('/compare')}
            disabled={!canCompare}
            className="px-5 py-2.5 bg-ink text-white text-[10px] uppercase tracking-[0.12em] font-semibold hover:bg-charcoal transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Compare Now
          </button>
        </div>
      </div>
    </div>
  );
}
