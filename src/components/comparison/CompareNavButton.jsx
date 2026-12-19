import { ArrowLeftRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCompare, MIN_COMPARE } from '../../context/CompareContext';

// "Compare" control shown beside Sort by / Filters in the catalogue header.
export default function CompareNavButton() {
  const { count, max, canCompare } = useCompare();
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate('/compare')}
      disabled={!canCompare}
      title={canCompare ? 'Compare selected products' : `Select at least ${MIN_COMPARE} products to compare`}
      className="border border-ink/60 enabled:hover:border-ink px-3.5 py-2 text-left transition bg-white min-w-[116px] disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <span className="flex items-center justify-between gap-2 text-[13px] font-medium text-ink">
        Compare <ArrowLeftRight className="w-3.5 h-3.5 text-ink stroke-[1.6]" />
      </span>
      <span className="block text-[9.5px] uppercase tracking-[0.06em] text-muted mt-0.5">
        {count ? `${count} OF ${max} SELECTED` : 'NONE SELECTED'}
      </span>
    </button>
  );
}
