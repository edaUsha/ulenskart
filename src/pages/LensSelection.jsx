import { useState } from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { Navigate, useNavigate } from 'react-router-dom';
import FrameIllustration from '../components/products/FrameIllustration';
import { LENS_PACKAGES, LENS_STEPS, POWER_TYPES } from '../data/lensPackages';
import { getProductById } from '../data/products';
import { useApp } from '../context/AppContext';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/priceCalculator';

export default function LensSelection() {
  const navigate = useNavigate();
  const { lensSession, showToast } = useApp();
  const { addItem } = useCart();
  const [step, setStep] = useState(1);
  const [config, setConfig] = useState({ powerType: '', lensPkg: '', lensAddOn: 0 });
  const [rx, setRx] = useState({ od: '', os: '', fileName: '' });

  const product = lensSession ? getProductById(lensSession.productId) : null;
  if (!product) return <Navigate to="/products" replace />;

  const commit = (cfg, prescription = null) => {
    addItem({ productId: product.id, size: lensSession.size, color: lensSession.color, ...cfg, prescription });
    showToast('Configured eyewear added to cart');
    navigate('/cart');
  };

  const selectPowerType = (title) => {
    if (title === 'Frame Only') return commit({ powerType: title, lensPkg: 'Frame Only', lensAddOn: 0 });
    setConfig((c) => ({ ...c, powerType: title }));
    setStep(2);
  };
  const selectPackage = (pk) => { setConfig((c) => ({ ...c, lensPkg: pk.name, lensAddOn: pk.addOn })); setStep(3); };
  const submitRx = () => {
    const hasRx = rx.od.trim() || rx.os.trim() || rx.fileName;
    commit(config, hasRx ? { od: rx.od.trim(), os: rx.os.trim(), fileName: rx.fileName } : null);
  };
  const goBack = () => (step === 1 ? navigate(`/product/${product.id}`) : setStep(step - 1));

  const card = 'w-full bg-white border border-hairline hover:border-ink p-5 flex items-center justify-between text-left transition';

  return (
    <div className="flex-1 bg-[#FAFAFA]">
      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={goBack} aria-label="Back" className="p-1.5 border border-line bg-white hover:border-ink"><ArrowLeft className="w-4 h-4" /></button>
          <h2 className="font-semibold text-lg text-ink">Select Lens Type</h2>
        </div>

        <div className="bg-white border border-hairline p-3 flex items-center gap-3 mb-6">
          <div className="w-20 bg-studio p-1.5 border border-hairline shrink-0"><FrameIllustration product={product} color={lensSession.color} /></div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-ink truncate">{product.name}</p>
            <p className="text-[11px] text-charcoal">Size {lensSession.size} • {formatINR(product.price)}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-8 text-center">
          {LENS_STEPS.map((label, i) => {
            const n = i + 1;
            const on = n <= step;
            return (
              <div key={label} className="space-y-1.5">
                <div className={`w-6 h-6 rounded-full text-white text-[11px] font-semibold flex items-center justify-center mx-auto ${on ? 'bg-ink' : 'bg-gray-300'}`}>{n}</div>
                <p className={`text-[11px] ${n === step ? 'font-semibold text-ink' : 'font-medium text-muted'}`}>{label}</p>
                <div className={`h-[2px] w-full ${on ? 'bg-mint' : 'bg-gray-200'}`} />
              </div>
            );
          })}
        </div>

        <div className="space-y-3">
          {step === 1 && (
            <>
              <h3 className="text-sm font-semibold text-ink mb-3">Select your Power Type:</h3>
              {POWER_TYPES.map((o) => (
                <button key={o.title} onClick={() => selectPowerType(o.title)} className={card}>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-ink">{o.title}</span>
                      {o.badge && <span className="px-2 py-0.5 bg-[#EEF2FF] text-navy text-[10px] font-medium rounded-full">{o.badge}</span>}
                    </div>
                    <p className="text-xs text-charcoal mt-1">{o.desc}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-ink" />
                </button>
              ))}
            </>
          )}

          {step === 2 && (
            <>
              <h3 className="text-sm font-semibold text-ink mb-3">Choose Lens Package:</h3>
              {LENS_PACKAGES.map((pk) => (
                <button key={pk.name} onClick={() => selectPackage(pk)} className={card}>
                  <div>
                    <p className="text-sm font-semibold text-ink">{pk.name}</p>
                    <p className="text-xs text-charcoal mt-1">{pk.desc}</p>
                    <p className="text-[11px] text-muted mt-1">Total with this package: {formatINR(product.price + pk.addOn)}</p>
                  </div>
                  <span className="text-sm font-bold text-ink">+ ₹{pk.addOn}</span>
                </button>
              ))}
            </>
          )}

          {step === 3 && (
            <div className="bg-white border border-hairline p-6 space-y-4">
              <h3 className="text-sm font-semibold text-ink">Add Power / Prescription</h3>
              <p className="text-xs text-charcoal">Upload your prescription now or skip and submit after checkout.</p>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <input value={rx.od} onChange={(e) => setRx({ ...rx, od: e.target.value })} type="text" placeholder="Right Eye (OD) e.g. -1.25" className="px-3 py-2.5 border border-line focus:border-ink focus:outline-none" />
                <input value={rx.os} onChange={(e) => setRx({ ...rx, os: e.target.value })} type="text" placeholder="Left Eye (OS) e.g. -1.50" className="px-3 py-2.5 border border-line focus:border-ink focus:outline-none" />
              </div>
              <div className="p-4 border border-dashed border-ink/30 bg-studio text-center text-xs">
                <input type="file" accept="image/*,application/pdf" onChange={(e) => setRx({ ...rx, fileName: e.target.files?.[0]?.name || '' })} className="mx-auto block text-[11px]" />
              </div>
              <button onClick={submitRx} className="w-full py-3.5 bg-ink text-white text-xs uppercase tracking-[0.12em] font-semibold hover:bg-charcoal transition">
                Add to Cart &amp; View Bill Details
              </button>
            </div>
          )}
        </div>

        {step >= 2 && (
          <div className="mt-6 bg-white border border-hairline px-5 py-4 flex items-center justify-between text-xs">
            <div className="text-charcoal">
              Frame {formatINR(product.price)} + Lens {formatINR(config.lensAddOn)}
              {config.lensPkg && <span className="text-muted"> ({config.lensPkg})</span>}
            </div>
            <div className="text-sm font-bold text-ink">Total {formatINR(product.price + config.lensAddOn)}</div>
          </div>
        )}
      </div>
    </div>
  );
}
