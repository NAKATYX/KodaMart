import { Link } from 'react-router-dom';
import Badge from './atoms/Badge';
import ProductPhoto from './ProductPhoto';
import { StarIcon } from './icons';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const { id, name, price, was, photo, tag, rating, reviews } = product;
  const savings = was ? Math.round(((was - price) / was) * 100) : 0;
  const isSaleBadge = tag?.kind === 'sale';

  return (
    <Link to={`/product/${id}`} className={styles.card}>
      <div className={styles.photoWrap}>
        {tag && (
          <div className={styles.badge}>
            <Badge kind={tag.kind}>{tag.label}</Badge>
          </div>
        )}
        <ProductPhoto kind={photo} />
      </div>
      <div className={styles.info}>
        <div className={styles.name}>{name}</div>
        {rating && reviews >= 30 && (
          <div className={styles.rating}>
            <StarIcon size={12} />
            <span>{rating.toFixed(1)} · {reviews}</span>
          </div>
        )}
        <div className={styles.priceRow}>
          <span className={styles.price}>₦{price.toLocaleString()}</span>
          {was && (
            <>
              <span className={styles.was}>₦{was.toLocaleString()}</span>
              {!isSaleBadge && <span className={styles.savings}>−{savings}%</span>}
            </>
          )}
        </div>
      </div>
    </Link>
  );
}
