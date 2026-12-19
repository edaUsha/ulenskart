import { useEffect, useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { FILTER_GROUPS, PRICE_MAX, PRICE_MIN, PRICE_STEP } from '../../data/filters';
import { formatINR } from '../../utils/priceCalculator';

// Slide-over filter drawer. Edits a draft copy; APPLY commits it, RESET clears everything.
export default function ProductFilters({ open, filters, onApply, onReset, onClose }) {
  const [draft, setDraft] = useState(filters);
  const [collapsed, setCollapsed] = useState({ age: true, fit: true, brand: true });

  useEffect(() => { if (open) setDraft(filters); }, [open, filters]);
  if (!open) return null;

  const toggleOption = (groupId, opt) =>
    setDraft((d) => ({
      ...d,
      [groupId]: d[groupId].includes(opt) ? d[groupId].filter((x) => x !== opt) : [...d[groupId], opt],
    }));
  const toggleGroup = (id) => setCollapsed((c) => ({ ...c, [id]: !c[id] }));

  return (
    <div className="fixed inset-0 z-50 bg-ink/35" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-white border-l border-line flex flex-col">
        <div className="px-6 py-5 border-b border-hairline flex items-center justify-between">
          <h2 className="text-xl font-semibold text-ink">Filters</h2>
          <button onClick={onClose} aria-label="Close filters" className="w-8 h-8 border border-ink flex items-center justify-center text-ink hover:bg-studio">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 divide-y divide-hairline">
          <div className="py-3.5">
            <div className="w-full flex items-center justify-between text-xs font-semibold text-ink"><span>Price</span></div>
            <div className="pt-3 space-y-2 text-xs text-charcoal">
              <div className="flex justify-between text-[11px] font-medium text-ink"><span>Max Price</span><span>{formatINR(draft.maxPrice)}</span></div>
              <input
                type="range" min={PRICE_MIN} max={PRICE_MAX} step={PRICE_STEP} value={draft.maxPrice}
                onChange={(e) => setDraft((d) => ({ ...d, maxPrice: Number(e.target.value) }))}
                className="studio-range" aria-label="Maximum price"
              />
            </div>
          </div>

          {FILTER_GROUPS.map((g) => (
            <div key={g.id} className="py-3.5">
              <button onClick={() => toggleGroup(g.id)} className="w-full flex items-center justify-between text-xs font-semibold text-ink">
                <span>{g.label}{draft[g.id].length ? ` (${draft[g.id].length})` : ''}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-charcoal transition ${collapsed[g.id] ? '' : 'rotate-180'}`} />
              </button>
              {!collapsed[g.id] && (
                <div className="pt-3 space-y-2 text-xs text-charcoal">
                  {g.options.map((opt) => (
                    <label key={opt} className="flex items-center gap-2 cursor-pointer hover:text-ink">
                      <input type="checkbox" checked={draft[g.id].includes(opt)} onChange={() => toggleOption(g.id, opt)} className="w-3.5 h-3.5 accent-black" />
                      {opt}
                    </label>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="p-5 border-t border-hairline grid grid-cols-2 gap-3 bg-white">
          <button onClick={() => onApply(draft)} className="py-3 bg-ink hover:bg-charcoal text-white text-[11px] uppercase tracking-[0.1em] font-semibold transition">APPLY</button>
          <button onClick={() => { onReset(); onClose(); }} className="py-3 border border-ink text-ink text-[11px] uppercase tracking-[0.1em] font-semibold hover:bg-studio transition">RESET</button>
        </div>
      </div>
    </div>
  );
}
