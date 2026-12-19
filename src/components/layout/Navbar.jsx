import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { CATEGORIES } from '../../data/categories';
import { catalogUrl } from '../../utils/productFilters';
import { useApp } from '../../context/AppContext';

export default function Navbar({ mobile = false }) {
  const { openModal } = useApp();
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const active = pathname === '/products' && !params.get('shape') && !params.get('gender') ? params.get('category') : null;

  const linkCls = (cat) =>
    `${mobile ? '' : 'hover:text-charcoal transition pb-0.5 border-b'} ${active === cat && !mobile ? 'border-ink' : 'border-transparent'}`;

  const items = (
    <>
      {CATEGORIES.map((cat) => (
        <Link key={cat} to={catalogUrl({ category: cat })} className={linkCls(cat)}>{cat}</Link>
      ))}
      <button onClick={() => openModal('stores')} className={mobile ? '' : 'hover:text-charcoal transition pb-0.5'}>Stores</button>
    </>
  );

  return mobile ? (
    <div className="flex items-center gap-4 overflow-x-auto text-xs text-ink whitespace-nowrap pb-0.5">{items}</div>
  ) : (
    <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-[13px] font-normal text-ink whitespace-nowrap">{items}</nav>
  );
}
