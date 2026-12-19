import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { catalogUrl } from '../../utils/productFilters';

const linkCls = 'block hover:text-white text-left';

export default function Footer() {
  const { openModal } = useApp();
  const Heading = ({ children }) => (
    <p className="text-white font-semibold uppercase tracking-[0.12em] text-[10px] mb-3">{children}</p>
  );

  return (
    <footer className="bg-black text-white mt-10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 pt-14 pb-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 text-[11px] text-white/70 pb-12 border-b border-white/15">
          <div className="space-y-2.5">
            <Heading>About</Heading>
            <Link to={catalogUrl({ category: 'Eyeglasses' })} className={linkCls}>Eyeglasses</Link>
            <Link to={catalogUrl({ category: 'Sunglasses' })} className={linkCls}>Sunglasses</Link>
            <Link to={catalogUrl({ category: 'Contact Lenses' })} className={linkCls}>Contact Lenses</Link>
            <button onClick={() => openModal('stores')} className={linkCls}>Store Locator</button>
          </div>
          <div className="space-y-2.5">
            <Heading>Collections</Heading>
            <Link to={catalogUrl({ gender: 'Kids' })} className={linkCls}>Hooper Kids</Link>
            <Link to={catalogUrl({ category: 'Eyeglasses' })} className={linkCls}>John Jacobs</Link>
            <Link to={catalogUrl({ category: 'Eyeglasses' })} className={linkCls}>Vincent Chase</Link>
            <Link to={catalogUrl({ category: 'Eyeglasses' })} className={linkCls}>Lenskart Hustlr</Link>
          </div>
          <div className="space-y-2.5">
            <Heading>Help</Heading>
            <button onClick={() => openModal('stores')} className={linkCls}>Free Eye Test</button>
            <span className="block">Shipping &amp; Returns</span>
            <span className="block">365 Days Warranty</span>
          </div>
          <div className="space-y-2.5">
            <Heading>Connect</Heading>
            <span className="block">Instagram</span>
            <span className="block">YouTube</span>
            <span className="block">Careers</span>
            <span className="block">Engineering Blog</span>
          </div>
          <div className="space-y-2.5">
            <Heading>Legal</Heading>
            <span className="block">Terms &amp; Conditions</span>
            <span className="block">Privacy Policy</span>
            <span className="block">Disclaimer</span>
          </div>
        </div>

        <div className="pt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="font-serif text-4xl sm:text-5xl font-semibold leading-[1.05]">
            Do More.<br /><em className="italic font-normal">Be More.</em>
          </div>
          <p className="text-[10px] uppercase tracking-[0.12em] text-white/50">
            © 2026 Lenskart Interactive Demo • All 5 Architecture Modules
          </p>
        </div>
      </div>
    </footer>
  );
}
