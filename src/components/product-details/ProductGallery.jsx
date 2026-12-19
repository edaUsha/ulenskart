import { RotateCw } from 'lucide-react';
import FrameIllustration from '../products/FrameIllustration';
import { useApp } from '../../context/AppContext';

export default function ProductGallery({ product, color }) {
  const { showToast } = useApp();
  return (
    <div className="lg:col-span-7 bg-studio border border-hairline aspect-[4/3.1] relative flex items-center justify-center p-10 sm:p-16">
      <div className="w-full max-w-[420px]">
        <FrameIllustration product={product} color={color} />
      </div>
      <div className="absolute bottom-5 left-5 flex border border-ink bg-white text-[11px] font-medium text-ink">
        <button onClick={() => showToast('360° interactive spin preview active')} className="px-4 py-2 flex items-center gap-1.5 hover:bg-studio transition">
          <RotateCw className="w-3.5 h-3.5" /> 360°
        </button>
      </div>
    </div>
  );
}
