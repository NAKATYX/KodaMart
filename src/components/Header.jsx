import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { SearchIcon, BagIcon, CloseIcon, MenuIcon } from './icons';
import { useCart } from '../context/CartContext';
import { searchProducts, CATEGORIES } from '../data/products';
import styles from './Header.module.css';

export default function Header() {
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery]     = useState('');
  const [results, setResults] = useState([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [expanded, setExpanded]     = useState(null);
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

  useEffect(() => { setMobileMenu(false); setAccountOpen(false); }, [location]);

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
      <div className={styles.top}>
        <Link to="/" className={styles.logoLink}>
          <Logo size={34} />
          <span style={{ fontSize: '18px', fontWeight: 700, color: '#2B0B5E', marginLeft: '4px' }}>KodaMart</span>
        </Link>

        {/* Desktop categories */}
        <nav className={styles.categories}>
          {CATEGORIES.map(cat => (
            <Link
              key={cat.id}
              to={`/category/${cat.id}`}
              className={[styles.catPill, location.pathname.startsWith(`/category/${cat.id}`) ? styles.catPillActive : ''].join(' ')}
            >
              {cat.label}
            </Link>
          ))}
          <Link to="/about" className={styles.catPill}>How We Sort</Link>
          <a href="#sale" className={[styles.catPill, styles.sale].join(' ')}>Sale</a>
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

          {/* Account dropdown */}
          <div className={styles.accountDropdown}>
            <button className={styles.accountBtn} onClick={() => setAccountOpen(!accountOpen)} aria-label="account menu">
              Account
            </button>
            {accountOpen && (
              <div className={styles.accountMenu}>
                <a href="#profile" className={styles.accountLink}>Profile</a>
                <a href="#orders" className={styles.accountLink}>Orders</a>
                <a href="#help" className={styles.accountLink}>Help</a>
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
          {CATEGORIES.map(cat => (
            <div key={cat.id} className={styles.mobileNavGroup}>
              <div className={styles.mobileNavRow}>
                <Link to={`/category/${cat.id}`} className={styles.mobileNavLink}>
                  {cat.label}
                </Link>
                <button
                  className={styles.mobileExpandBtn}
                  onClick={() => setExpanded(expanded === cat.id ? null : cat.id)}
                  aria-label="expand subcategories"
                >
                  {expanded === cat.id ? '−' : '+'}
                </button>
              </div>
              {expanded === cat.id && (
                <div className={styles.mobileSubList}>
                  {cat.subcategories.map(sub => (
                    <Link
                      key={sub.id}
                      to={`/category/${cat.id}/${sub.id}`}
                      className={styles.mobileSubLink}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      )}
    </header>
  );
}
