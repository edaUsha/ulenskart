import { useState } from 'react';
import { Link } from 'react-router-dom';
import FrameIllustration from '../products/FrameIllustration';
import { useApp } from '../../context/AppContext';
import { NOT_AVAILABLE, SPEC_ROWS, getProductSpecs, rowDiffers } from '../../utils/compareSpecs';
import { formatINR } from '../../utils/priceCalculator';

export default function ComparisonTable({ products, onRemove, onAddToCart }) {
  const { getCardColor } = useApp();
  const [onlyDiffs, setOnlyDiffs] = useState(false);

  const specs = products.map(getProductSpecs);
  const rows = SPEC_ROWS.map((row) => {
    const values = specs.map((s) => s[row.key]);
    return { ...row, values, differs: rowDiffers(values) };
  });
  const visibleRows = onlyDiffs ? rows.filter((r) => r.differs) : rows;
  const diffCount = rows.filter((r) => r.differs).length;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <p className="text-[11px] text-charcoal flex items-center gap-2">
          <span className="inline-block w-3 h-3 bg-goldbg border border-goldborder" />
          Highlighted rows show specifications that differ ({diffCount} of {rows.length}).
        </p>
        <label className="flex items-center gap-2 text-[11px] text-ink cursor-pointer">
          <input type="checkbox" checked={onlyDiffs} onChange={(e) => setOnlyDiffs(e.target.checked)} className="w-3.5 h-3.5 accent-black" />
          Show differences only
        </label>
      </div>

      <div className="overflow-x-auto border border-hairline bg-white">
        <table className="w-full border-collapse table-fixed" style={{ minWidth: 140 + products.length * 230 }}>
          <colgroup>
            <col style={{ width: 140 }} />
            {products.map((p) => <col key={p.id} />)}
          </colgroup>
          <thead>
            <tr>
              <th scope="col" className="sticky left-0 z-10 bg-white p-4 text-left align-bottom text-[10px] uppercase tracking-[0.12em] text-muted font-medium border-b border-hairline">
                Product
              </th>
              {products.map((p) => (
                <th key={p.id} scope="col" className="p-4 align-top text-left font-normal border-b border-l border-hairline">
                  <Link to={`/product/${p.id}`} className="block bg-studio border border-hairline h-40 p-4" aria-label={`View ${p.name}`}>
                    <FrameIllustration product={p} color={getCardColor(p)} className="w-full h-full" />
                  </Link>
                  <Link to={`/product/${p.id}`} className="block mt-3 text-[13px] font-semibold text-ink hover:text-charcoal leading-snug">{p.name}</Link>
                  {p.brand && <p className="text-[10.5px] uppercase tracking-[0.1em] text-charcoal mt-0.5">{p.brand}</p>}
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-base font-bold text-ink">{formatINR(p.price)}</span>
                    {p.originalPrice > p.price && <span className="text-[11px] text-muted line-through">{formatINR(p.originalPrice)}</span>}
                  </div>
                  <button onClick={() => onAddToCart(p)} className="mt-3 w-full py-2.5 bg-ink text-white text-[10px] uppercase tracking-[0.12em] font-semibold hover:bg-charcoal transition">
                    Add to Cart
                  </button>
                  <button onClick={() => onRemove(p.id)} className="mt-2 w-full text-[10px] uppercase tracking-[0.1em] text-charcoal underline hover:text-ink">
                    Remove
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row) => (
              <tr key={row.key} data-differs={row.differs} className={row.differs ? 'bg-goldbg/60' : ''}>
                <th scope="row" className={`sticky left-0 z-10 p-4 text-left align-top text-[11px] font-semibold text-ink border-b border-hairline ${row.differs ? 'bg-[#FEF9E6]' : 'bg-white'}`}>
                  {row.label}
                  {row.differs && <span className="block mt-1 text-[9px] uppercase tracking-[0.1em] font-medium text-[#8A6D00]">Differs</span>}
                </th>
                {row.values.map((v, i) => {
                  const na = v === NOT_AVAILABLE;
                  return (
                    <td key={products[i].id} className={`p-4 align-top text-xs border-b border-l border-hairline ${na ? 'text-muted italic' : row.differs ? 'text-ink font-semibold' : 'text-charcoal'}`}>
                      {row.key === 'colour' && !na && (
                        <span className="flex items-center gap-1 mb-1.5">
                          {products[i].colors.map((c) => <span key={c} className="w-3 h-3 rounded-full border border-gray-300" style={{ backgroundColor: c }} />)}
                        </span>
                      )}
                      {v}
                    </td>
                  );
                })}
              </tr>
            ))}
            {!visibleRows.length && (
              <tr><td colSpan={products.length + 1} className="p-6 text-center text-xs text-charcoal">These products have identical specifications.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
