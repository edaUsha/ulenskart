import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Toast from './components/layout/Toast';
import AuthModal from './components/modals/AuthModal';
import WishlistModal from './components/modals/WishlistModal';
import StoresModal from './components/modals/StoresModal';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetails from './pages/ProductDetails';
import LensSelection from './pages/LensSelection';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import CompareProducts from './pages/CompareProducts';
import NotFound from './pages/NotFound';
import { useApp } from './context/AppContext';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [pathname]);
  return null;
}

export default function App() {
  const { modal } = useApp();
  return (
    <div className="bg-white text-ink font-sans overflow-x-hidden flex flex-col min-h-screen">
      <ScrollToTop />
      <Header />
      <main className="flex-1 flex flex-col">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Catalog />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/lens-selection" element={<LensSelection />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/compare" element={<CompareProducts />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {modal === 'auth' && <AuthModal />}
      {modal === 'wishlist' && <WishlistModal />}
      {modal === 'stores' && <StoresModal />}
      <Toast />
    </div>
  );
}
