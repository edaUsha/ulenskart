import { X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const STORES = [
  { name: 'Anna Nagar Flagship Store', info: '2nd Avenue, Chennai • Open till 9:30 PM' },
  { name: 'T. Nagar Studio', info: 'Pondy Bazaar, Chennai • Free Eye Test' },
  { name: 'Velachery Experience Center', info: 'Phoenix Marketcity, Chennai' },
];

export default function StoresModal() {
  const { closeModal } = useApp();
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40" onMouseDown={(e) => e.target === e.currentTarget && closeModal()}>
      <div className="bg-white w-full max-w-md border border-line" role="dialog" aria-modal="true" aria-label="Stores">
        <div className="px-6 py-4 border-b border-hairline flex items-center justify-between">
          <h3 className="font-serif text-xl font-semibold text-ink">Lenskart Stores — Chennai</h3>
          <button onClick={closeModal} aria-label="Close" className="p-1 text-ink hover:text-charcoal"><X className="w-5 h-5 stroke-[1.4]" /></button>
        </div>
        <div className="p-6 space-y-4 text-xs">
          {STORES.map((s, i) => (
            <div key={s.name} className={i < STORES.length - 1 ? 'border-b border-hairline pb-3' : ''}>
              <p className="font-semibold text-ink">{s.name}</p>
              <p className="text-charcoal mt-0.5">{s.info}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
