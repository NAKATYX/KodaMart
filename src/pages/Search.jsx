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
        <div className={styles.eyebrow}>search results</div>
        <h1 className={styles.title}>
          {query ? `"${query}"` : 'search'}
        </h1>
        {query && (
          <p className={styles.count}>
            {results.length} product{results.length !== 1 ? 's' : ''} found
          </p>
        )}

        {results.length === 0 && query && (
          <div className={styles.empty}>
            <p className={styles.emptyTitle}>nothing here yet. we only stock it once we've tested it.</p>
            <p className={styles.emptySub}>try searching for something else — phones, sony, macbook, jbl.</p>
          </div>
        )}

        <div className={styles.grid}>
          {results.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </main>
  );
}
