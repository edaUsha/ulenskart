import { useApp } from '../../context/AppContext';

const SIZES = ['S', 'M', 'L', 'XL'];

export default function SizeSelector({ size, onChange }) {
  const { showToast } = useApp();
  return (
    <div>
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-xs font-medium text-ink">Frame Size</span>
        <button onClick={() => showToast('Medium fits 80% of faces (Frame Width: 138mm)')} className="text-[10px] uppercase tracking-[0.1em] text-charcoal border-b border-charcoal pb-0.5 hover:text-ink">
          SIZE GUIDE →
        </button>
      </div>
      <div className="grid grid-cols-4 gap-2 max-w-[260px]">
        {SIZES.map((s) => (
          <button
            key={s}
            onClick={() => onChange(s)}
            aria-pressed={s === size}
            className={`py-2.5 border text-xs transition ${s === size ? 'border-ink font-semibold' : 'border-hairline font-medium hover:border-ink'}`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
