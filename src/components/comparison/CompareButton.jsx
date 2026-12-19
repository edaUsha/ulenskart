import { Check, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useCompare } from '../../context/CompareContext';

// Add to Compare / Remove toggle used on every product card.
export default function CompareButton({ product }) {
  const { has, add, remove, count, category, max } = useCompare();
  const { showToast } = useApp();
  const selected = has(product.id);
  const blocked = !selected && (count >= max || (category && product.category !== category));

  const onClick = (e) => {
    e.stopPropagation(); // the card itself navigates to the product page
    if (selected) { remove(product.id); showToast('Removed from compare'); return; }
    showToast(add(product.id).message);
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.08em] font-medium border px-2.5 py-1.5 transition self-start ${
        selected ? 'bg-ink text-white border-ink' : 'bg-white text-ink border-line hover:border-ink'
      } ${blocked ? 'opacity-50' : ''}`}
    >
      {selected ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
      {selected ? 'Remove from Compare' : 'Add to Compare'}
    </button>
  );
}
