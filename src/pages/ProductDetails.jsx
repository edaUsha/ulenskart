import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import ProductGallery from '../components/product-details/ProductGallery';
import ProductInfo from '../components/product-details/ProductInfo';
import NotFound from './NotFound';
import { getProductById } from '../data/products';
import { useApp } from '../context/AppContext';
import { catalogUrl } from '../utils/productFilters';

function ProductDetailsView({ product }) {
  const { getCardColor } = useApp();
  const [color, setColor] = useState(() => getCardColor(product));
  const [size, setSize] = useState('M');

  return (
    <div className="flex-1">
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <Link to={catalogUrl()} className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.08em] text-charcoal hover:text-ink mb-6">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Catalog
        </Link>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <ProductGallery product={product} color={color} />
          <ProductInfo product={product} color={color} size={size} onColorChange={setColor} onSizeChange={setSize} />
        </div>
      </div>
    </div>
  );
}

export default function ProductDetails() {
  const { id } = useParams();
  const product = getProductById(id);
  if (!product) return <NotFound message="Product not found" />;
  return <ProductDetailsView key={product.id} product={product} />;
}
