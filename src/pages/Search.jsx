import { useSearchParams } from 'react-router-dom';
import { searchProducts } from '../data/products';
import ProductCard from '../components/ProductCard';
import styles from './Search.module.css';

export default function Search() {
  const [params] = useSearchParams();
  const query    = params.get('q') || '';
  const results  = query ? searchProducts(query) : [];

  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <div className={styles.eyebrow}>Search Results</div>
        <h1 className={styles.title}>
          {query ? `"${query}"` : 'Search'}
        </h1>
        {query && (
          <p className={styles.count}>
            {results.length} product{results.length !== 1 ? 's' : ''} found
          </p>
        )}

        {results.length === 0 && query && (
          <div className={styles.empty}>
            <p className={styles.emptyTitle}>Nothing Here Yet. We Only Stock It Once We've Tested It.</p>
            <p className={styles.emptySub}>Try searching for something else. Phones, Sony, MacBook, JBL.</p>
          </div>
        )}

        <div className={styles.grid}>
          {results.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </main>
  );
}
