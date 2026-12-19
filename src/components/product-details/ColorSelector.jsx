import FrameIllustration from '../products/FrameIllustration';

export default function ColorSelector({ product, color, onChange }) {
  const idx = product.colors.indexOf(color);
  const name = product.colorNames?.[idx] || 'Classic';
  return (
    <div>
      <p className="text-xs text-charcoal mb-2.5">Color <strong className="text-ink">{name}</strong></p>
      <div className="flex items-center gap-2 flex-wrap">
        {product.colors.map((col, i) => (
          <button
            key={col}
            onClick={() => onChange(col)}
            aria-label={product.colorNames?.[i] || col}
            className={`w-16 h-11 bg-studio p-1.5 border transition ${col === color ? 'border-ink' : 'border-hairline hover:border-gray-400'}`}
          >
            <FrameIllustration product={product} color={col} />
          </button>
        ))}
      </div>
    </div>
  );
}
