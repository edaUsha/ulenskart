import { Heart, ShoppingCart, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import SearchBar from './SearchBar';
import { useApp } from '../../context/AppContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import { catalogUrl } from '../../utils/productFilters';

export default function Header() {
  const { openModal } = useApp();
  const { count } = useCart();
  const { ids } = useWishlist();
  const { user } = useAuth();
  const navigate = useNavigate();

  const badge = 'absolute -top-1 -right-1.5 min-w-[16px] h-[16px] px-1 bg-ink text-white text-[9px] font-semibold rounded-full flex items-center justify-center';

  return (
    <>
      {/* Promotional announcement bar (copy taken from the Gold Max / coupon offers in the original) */}
      <div className="bg-navy text-white">
        <button
          onClick={() => navigate(catalogUrl())}
          className="block w-full max-w-[1440px] mx-auto px-4 py-2 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-center font-medium hover:text-white/80 transition"
        >
          Gold Max: Buy 1 Get 1 Free • Use code LENS500 for ₹500 off
        </button>
      </div>

      <header className="sticky top-0 z-40 bg-white border-b border-hairline">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 lg:gap-10 min-w-0">
            <Link to="/" className="shrink-0 flex items-center" title="Lenskart Home">
              <svg className="w-11 h-6 text-ink" viewBox="0 0 64 28" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 14c0-5 4-9 10-9 5 0 8.5 3.5 11.5 9-3 5.5-6.5 9-11.5 9-6 0-10-4-10-9Z" />
                <path d="M60 14c0-5-4-9-10-9-5 0-8.5 3.5-11.5 9 3 5.5 6.5 9 11.5 9 6 0 10-4 10-9Z" />
                <circle cx="14" cy="14" r="6.2" strokeWidth="1.6" />
                <circle cx="50" cy="14" r="6.2" strokeWidth="1.6" />
                <path d="M25.5 14h13" strokeWidth="2" />
              </svg>
            </Link>
            <Navbar />
          </div>

          <div className="flex items-center gap-4 sm:gap-5 shrink-0">
            <SearchBar />
            <button onClick={() => openModal('wishlist')} className="relative p-1 text-ink hover:text-charcoal transition" title="Wishlist" aria-label="Wishlist">
              <Heart className="w-[19px] h-[19px] stroke-[1.4]" />
              <span className={badge}>{ids.length}</span>
            </button>
            <Link to="/cart" className="relative p-1 text-ink hover:text-charcoal transition" title="Shopping Cart" aria-label="Shopping cart">
              <ShoppingCart className="w-[19px] h-[19px] stroke-[1.4]" />
              <span className={badge}>{count}</span>
            </Link>
            <button onClick={() => openModal('auth')} className="relative p-1 text-ink hover:text-charcoal transition flex items-center gap-1" title="Account / Sign In" aria-label="Account">
              <User className="w-[19px] h-[19px] stroke-[1.4]" />
              {user && <span className="w-1.5 h-1.5 rounded-full bg-mint" />}
            </button>
          </div>
        </div>

        <div className="md:hidden border-t border-hairline px-4 py-2 space-y-2">
          <SearchBar mobile />
          <Navbar mobile />
        </div>
      </header>
    </>
  );
}
