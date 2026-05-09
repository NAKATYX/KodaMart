import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PRODUCTS, CATEGORIES, BRANDS, PRICE_RANGES } from '../data/products';
import ProductCard from '../components/ProductCard';
import styles from './Category.module.css';

const SORTS = [
  { id: 'newest',     label: 'Newest First' },
  { id: 'price-asc',  label: 'Price: Low To High' },
  { id: 'price-desc', label: 'Price: High To Low' },
  { id: 'rating',     label: 'Top Rated' },
];

export default function Category() {
  const { cat } = useParams();
  const navigate = useNavigate();

  const category = CATEGORIES.find(c => c.id === cat);
  const allProducts = PRODUCTS.filter(p => p.category === cat);

  const [selectedBrands,  setSelectedBrands]  = useState([]);
  const [selectedPrices,  setSelectedPrices]  = useState([]);
  const [sort, setSort] = useState('newest');

  const brandsInCat = [...new Set(allProducts.map(p => p.brand))].sort();

  const filtered = useMemo(() => {
    let ps = allProducts;
    if (selectedBrands.length) ps = ps.filter(p => selectedBrands.includes(p.brand));
    if (selectedPrices.length) {
      ps = ps.filter(p => selectedPrices.some(rid => {
        const r = PRICE_RANGES.find(x => x.id === rid);
        return r && p.price >= r.min && p.price < r.max;
      }));
    }
    switch (sort) {
      case 'price-asc':  return [...ps].sort((a, b) => a.price - b.price);
      case 'price-desc': return [...ps].sort((a, b) => b.price - a.price);
      case 'rating':     return [...ps].sort((a, b) => (b.rating || 0) - (a.rating || 0));
      default:           return ps;
    }
  }, [allProducts, selectedBrands, selectedPrices, sort]);

  const toggleBrand = (b) => setSelectedBrands(prev =>
    prev.includes(b) ? prev.filter(x => x !== b) : [...prev, b]);

  const togglePrice = (id) => setSelectedPrices(prev =>
    prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  const clearAll = () => { setSelectedBrands([]); setSelectedPrices([]); };

  if (!category) return (
    <div className={styles.notFound}>
      <p>Category Not Found.</p>
      <button onClick={() => navigate('/')}>← Back Home</button>
    </div>
  );

  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.eyebrow}>Shop · {category.label}</div>
          <h1 className={styles.title}>{category.label}</h1>
        </header>

        <div className={styles.layout}>
          {/* Sidebar filters */}
          <aside className={styles.sidebar}>
            {(selectedBrands.length + selectedPrices.length) > 0 && (
              <button className={styles.clearAll} onClick={clearAll}>Clear All Filters</button>
            )}

            <FilterGroup title="Brand">
              {brandsInCat.map(b => (
                <FilterItem key={b} label={b} checked={selectedBrands.includes(b)} onChange={() => toggleBrand(b)} />
              ))}
            </FilterGroup>

            <FilterGroup title="Price">
              {PRICE_RANGES.map(r => (
                <FilterItem key={r.id} label={r.label} checked={selectedPrices.includes(r.id)} onChange={() => togglePrice(r.id)} />
              ))}
            </FilterGroup>

            <FilterGroup title="Status">
              <FilterItem label="In Stock" checked={false} onChange={() => {}} />
              <FilterItem label="Koda Verified" checked={false} onChange={() => {}} />
              <FilterItem label="On Sale" checked={false} onChange={() => {}} />
            </FilterGroup>
          </aside>

          {/* Product grid */}
          <div className={styles.content}>
            <div className={styles.toolbar}>
              <span className={styles.count}>Showing {filtered.length} product{filtered.length !== 1 ? 's' : ''}</span>
              <select
                className={styles.sort}
                value={sort}
                onChange={e => setSort(e.target.value)}
              >
                {SORTS.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </div>

            {filtered.length === 0 ? (
              <div className={styles.empty}>
                <div className={styles.emptyTitle}>Nothing Matches Those Filters.</div>
                <div className={styles.emptySub}>Try Removing A Filter Or Two.</div>
                <button className={styles.clearAll} onClick={clearAll} style={{ marginTop: 16 }}>Clear Filters</button>
              </div>
            ) : (
              <div className={styles.grid}>
                {filtered.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

function FilterGroup({ title, children }) {
  return (
    <div className={styles.filterGroup}>
      <div className={styles.filterTitle}>{title}</div>
      <div className={styles.filterItems}>{children}</div>
    </div>
  );
}

function FilterItem({ label, checked, onChange }) {
  return (
    <label className={styles.filterItem}>
      <input type="checkbox" checked={checked} onChange={onChange} className={styles.checkbox} />
      <span>{label}</span>
    </label>
  );
}
