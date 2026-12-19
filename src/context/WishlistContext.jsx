import { createContext, useCallback, useContext } from 'react';
import useLocalStorage from '../utils/useLocalStorage';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [ids, setIds] = useLocalStorage('lk_wishlist', []);

  const has = useCallback((id) => ids.includes(id), [ids]);
  // Returns true if the product was added, false if removed.
  const toggle = useCallback((id) => {
    const added = !ids.includes(id);
    setIds(added ? [...ids, id] : ids.filter((x) => x !== id));
    return added;
  }, [ids, setIds]);
  const remove = useCallback((id) => setIds((prev) => prev.filter((x) => x !== id)), [setIds]);

  return <WishlistContext.Provider value={{ ids, has, toggle, remove }}>{children}</WishlistContext.Provider>;
}

export const useWishlist = () => useContext(WishlistContext);
