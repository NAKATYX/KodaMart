import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { SearchIcon, BagIcon, CloseIcon, MenuIcon } from './icons';
import { useCart } from '../context/CartContext';
import { searchProducts } from '../data/products';
import styles from './Header.module.css';

const NAV = [
  { label: 'Phones',    path: '/category/phones' },
  { label: 'Audio',     path: '/category/audio' },
  { label: 'Computing', path: '/category/computing' },
  { label: 'TV',        path: '/category/tv' },
  { label: 'Home',      path: '/category/home' },
];

export default function Header() {
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery]     = useState('');
  const [results, setResults] = useState([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const navigate  = useNavigate();
  const location  = useLocation();
  const searchRef = useRef(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 4);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    if (!query.trim()) { setResults([]); return; }
    setResults(searchProducts(query).slice(0, 6));
  }, [query]);

  useEffect(() => { setMobileMenu(false); }, [location]);

  const handleSearchKey = (e) => {
    if (e.key === 'Enter' && query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setQuery('');
      setResults([]);
      setSearchOpen(false);
    }
    if (e.key === 'Escape') { setQuery(''); setResults([]); setSearchOpen(false); }
  };

  return (
    <header className={[styles.header, scrolled ? styles.scrolled : ''].join(' ')}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logoLink}>
          <Logo size={32} />
          <span style={{ fontWeight: 800, fontSize: '16px', color: '#2B0B5E', marginLeft: '6px', letterSpacing: '-0.02em' }}>KodaMart</span>
        </Link>

        <nav className={styles.nav}>
          {NAV.map(n => (
            <Link key={n.path} to={n.path}
              className={[styles.navLink, location.pathname === n.path ? styles.navActive : ''].join(' ')}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          {/* Search */}
          <div className={styles.searchWrap} ref={searchRef}>
            <div className={[styles.searchBox, searchOpen ? styles.searchExpanded : ''].join(' ')}>
              <SearchIcon size={15} />
              <input
                placeholder="Search The Shelf"
                value={query}
                onChange={e => { setQuery(e.target.value); setSearchOpen(true); }}
                onFocus={() => setSearchOpen(true)}
                onKeyDown={handleSearchKey}
                className={styles.searchInput}
              />
              {query && (
                <button className={styles.clearBtn} onClick={() => { setQuery(''); setResults([]); }}>
                  <CloseIcon size={13} />
                </button>
              )}
            </div>
            {results.length > 0 && (
              <div className={styles.searchDropdown}>
                {results.map(p => (
                  <button key={p.id} className={styles.searchResult}
                    onClick={() => { navigate(`/product/${p.id}`); setQuery(''); setResults([]); setSearchOpen(false); }}>
                    <span className={styles.searchResultName}>{p.name}</span>
                    <span className={styles.searchResultPrice}>₦{p.price.toLocaleString()}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Cart */}
          <button className={styles.cartBtn} onClick={() => setOpen(true)} aria-label="open cart">
            <BagIcon size={16} />
            <span>Cart</span>
            {count > 0 && <span className={styles.cartBadge}>{count}</span>}
          </button>

          {/* Mobile menu toggle */}
          <button className={styles.menuBtn} onClick={() => setMobileMenu(v => !v)} aria-label="menu">
            {mobileMenu ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileMenu && (
        <nav className={styles.mobileNav}>
          {NAV.map(n => (
            <Link key={n.path} to={n.path} className={styles.mobileNavLink}>{n.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
