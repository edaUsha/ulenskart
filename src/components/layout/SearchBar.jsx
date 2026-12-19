import { Search } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

export default function SearchBar({ mobile = false }) {
  const { search, setSearch } = useApp();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const onChange = (e) => {
    const val = e.target.value;
    setSearch(val);
    if (val.trim() && pathname !== '/products') navigate('/products');
  };

  return (
    <div
      className={
        mobile
          ? 'flex items-center border-b border-ink/25 pb-1'
          : 'hidden sm:flex items-center border-b border-ink/30 focus-within:border-ink transition w-40 lg:w-52 pb-1'
      }
    >
      <Search className={`${mobile ? 'w-3.5 h-3.5' : 'w-4 h-4'} text-ink stroke-[1.5] shrink-0 mr-2`} />
      <input
        type="text"
        value={search}
        onChange={onChange}
        placeholder={mobile ? 'Search eyewear...' : 'Search'}
        aria-label="Search eyewear"
        className={`w-full bg-transparent ${mobile ? 'text-xs' : 'text-[13px]'} text-ink placeholder:text-muted focus:outline-none`}
      />
    </div>
  );
}
