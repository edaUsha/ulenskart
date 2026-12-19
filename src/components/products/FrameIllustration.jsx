import { useEffect, useId, useState } from 'react';

// SVG eyewear illustrations (ported from renderFrameSVG in the original HTML).
export default function FrameIllustration({ product, color, className = 'w-full h-auto' }) {
  const uid = useId().replace(/:/g, '');
  const c = color || product.colors[0];
  const topColor = product.twoTone || c;
  const lensFill = product.isSunglass ? 'rgba(17, 17, 17, 0.72)' : 'rgba(255, 255, 255, 0.45)';

  // Optional photos: /images/products/<id>-<colourNumber>.png, then /images/products/<id>.png.
  // If neither file exists, the SVG illustration below is shown.
  const colorIdx = product.colors.indexOf(c);
  const candidates = [
    ...(colorIdx >= 0 ? [`/images/products/${product.id}-${colorIdx + 1}.png`] : []),
    `/images/products/${product.id}.png`,
  ];
  const key = candidates.join('|');
  const [tried, setTried] = useState(0);
  useEffect(() => { setTried(0); }, [key]);
  if (tried < candidates.length) {
    return (
      <img
        src={candidates[tried]}
        alt={product.name}
        onError={() => setTried((t) => t + 1)}
        className={`${className} object-contain`}
      />
    );
  }

  if (product.isContactLens) {
    return (
      <svg viewBox="0 0 260 120" className={className} role="img" aria-label={product.name}>
        <defs>
          <radialGradient id={`cl-${uid}`} cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="70%" stopColor={c} stopOpacity="0.32" />
            <stop offset="100%" stopColor="#111111" stopOpacity="0.22" />
          </radialGradient>
        </defs>
        <ellipse cx="95" cy="64" rx="34" ry="32" fill={`url(#cl-${uid})`} stroke={c} strokeWidth="1.6" />
        <ellipse cx="165" cy="64" rx="34" ry="32" fill={`url(#cl-${uid})`} stroke={c} strokeWidth="1.6" />
        <path d="M77 50 Q88 42 100 44" stroke="#FFFFFF" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.8" />
        <path d="M147 50 Q158 42 170 44" stroke="#FFFFFF" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.8" />
      </svg>
    );
  }

  if (product.shape === 'Round') {
    return (
      <svg viewBox="0 0 280 130" className={className} fill="none" role="img" aria-label={product.name}>
        <ellipse cx="145" cy="106" rx="95" ry="6" fill="#000" opacity="0.06" />
        <path d="M40 50 L150 38 C162 37 169 40 176 47" stroke={topColor} strokeWidth="4" strokeLinecap="round" opacity="0.85" />
        <path d="M168 58 L250 40 C260 38 266 41 271 48" stroke={topColor} strokeWidth="5.5" strokeLinecap="round" />
        <ellipse cx="64" cy="67" rx="28" ry="27" fill={lensFill} stroke={c} strokeWidth="5.5" />
        <ellipse cx="136" cy="70" rx="34" ry="30" fill={lensFill} stroke={c} strokeWidth="6.5" />
        <path d="M92 60 C97 52, 102 52, 104 60" stroke={topColor} strokeWidth="5" strokeLinecap="round" />
        <path d="M116 55 L132 49" stroke="#FFFFFF" strokeWidth="2" opacity="0.65" strokeLinecap="round" />
      </svg>
    );
  }

  if (product.shape === 'Aviator') {
    return (
      <svg viewBox="0 0 280 130" className={className} fill="none" role="img" aria-label={product.name}>
        <ellipse cx="145" cy="108" rx="95" ry="6" fill="#000" opacity="0.06" />
        <path d="M36 46 L146 35 C158 34 166 37 172 44" stroke={topColor} strokeWidth="3.2" strokeLinecap="round" opacity="0.85" />
        <path d="M172 52 L252 38 C261 36 267 40 272 46" stroke={topColor} strokeWidth="4" strokeLinecap="round" />
        <path d="M30 48 C30 40, 88 40, 88 58 C88 86, 66 96, 48 90 C32 84, 29 66, 30 48 Z" fill={lensFill} stroke={c} strokeWidth="4" />
        <path d="M104 48 C104 38, 174 38, 174 58 C174 90, 148 102, 126 96 C106 90, 102 68, 104 48 Z" fill={lensFill} stroke={c} strokeWidth="4.5" />
        <line x1="82" y1="45" x2="112" y2="45" stroke={topColor} strokeWidth="3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 130" className={className} fill="none" role="img" aria-label={product.name}>
      <ellipse cx="145" cy="107" rx="102" ry="6" fill="#000" opacity="0.06" />
      <path d="M36 47 L152 34 C166 32 174 35 182 43" stroke={topColor} strokeWidth="4.8" strokeLinecap="round" opacity="0.82" />
      <path d="M170 53 L248 39 C260 37 267 40 272 48" stroke={topColor} strokeWidth="6.5" strokeLinecap="round" />
      <rect x="166" y="48" width="9" height="8" rx="1" fill="#D1D5DB" opacity="0.85" />
      <path d="M30 46 Q30 42 36 42 L84 44 Q90 45 90 52 L87 82 Q86 90 77 90 L41 87 Q32 85 31 76 Z" fill={lensFill} stroke={c} strokeWidth="5.5" strokeLinejoin="round" />
      <path d="M104 46 Q104 41 112 41 L167 44 Q173 45 173 53 L169 89 Q168 98 156 97 L115 93 Q105 91 104 81 Z" fill={lensFill} stroke={c} strokeWidth="6.5" strokeLinejoin="round" />
      {product.twoTone && (
        <>
          <path d="M29 46 Q30 42 36 42 L86 44" stroke={product.twoTone} strokeWidth="6.5" strokeLinecap="round" />
          <path d="M103 45 Q104 41 112 41 L170 44" stroke={product.twoTone} strokeWidth="7.5" strokeLinecap="round" />
        </>
      )}
      <path d="M89 54 C95 47, 100 47, 105 55" stroke={topColor} strokeWidth="5.5" strokeLinecap="round" />
      <circle cx="163" cy="54" r="1.4" fill="#E5E7EB" />
      <circle cx="163" cy="59" r="1.4" fill="#E5E7EB" />
      <path d="M116 53 L134 48" stroke="#FFFFFF" strokeWidth="2" opacity="0.65" strokeLinecap="round" />
    </svg>
  );
}
