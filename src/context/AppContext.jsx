import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import useLocalStorage from '../utils/useLocalStorage';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null); // 'auth' | 'wishlist' | 'stores' | null
  const [cardColors, setCardColors] = useState({});
  // Frame (product, colour, size) chosen on the PDP and carried into the lens flow.
  const [lensSession, setLensSession] = useLocalStorage('lk_lens_session', null);

  const showToast = useCallback((msg) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, msg }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2300);
  }, []);

  const openModal = useCallback((name) => setModal(name), []);
  const closeModal = useCallback(() => setModal(null), []);

  const getCardColor = useCallback((p) => cardColors[p.id] || p.colors[0], [cardColors]);
  const setCardColor = useCallback((id, color) => setCardColors((c) => ({ ...c, [id]: color })), []);

  const value = useMemo(
    () => ({ toasts, showToast, search, setSearch, modal, openModal, closeModal, getCardColor, setCardColor, lensSession, setLensSession }),
    [toasts, showToast, search, modal, openModal, closeModal, getCardColor, setCardColor, lensSession, setLensSession]
  );
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
