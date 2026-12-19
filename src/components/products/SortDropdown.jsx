import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { SORT_OPTIONS } from '../../data/filters';

export default function SortDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const active = SORT_OPTIONS.find((o) => o.value === value) || SORT_OPTIONS[0];

  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen((o) => !o)} className="text-left focus:outline-none" aria-haspopup="listbox" aria-expanded={open}>
        <span className="flex items-center gap-1 text-[13px] font-medium text-ink">
          Sort by <ChevronDown className="w-3.5 h-3.5 text-charcoal stroke-[1.6]" />
        </span>
        <span className="block text-[9.5px] uppercase tracking-[0.06em] text-muted mt-0.5">{active.short}</span>
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 w-52 bg-white border border-line z-30 py-1" role="listbox">
          {SORT_OPTIONS.map((o) => (
            <button
              key={o.value}
              onClick={() => { onChange(o.value); setOpen(false); }}
              className="w-full text-left px-4 py-2 text-[11px] text-ink hover:bg-studio flex items-center justify-between"
            >
              <span>{o.label}</span>
              {o.value === value && <Check className="w-3.5 h-3.5" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
