import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getProduct, getRelated } from '../data/products';
import ProductPhoto from '../components/ProductPhoto';
import ProductCard from '../components/ProductCard';
import Badge from '../components/atoms/Badge';
import Button from '../components/atoms/Button';
import { WhatsAppIcon, StarIcon, TruckIcon, ShieldIcon, RefreshIcon, ChevronRightIcon } from '../components/icons';
import { useCart } from '../context/CartContext';
import styles from './Product.module.css';

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const product = getProduct(id);
  const related = product ? getRelated(product) : [];

  if (!product) return (
    <div className={styles.notFound}>
      <p>Product Not Found.</p>
      <button onClick={() => navigate('/')}>← Back Home</button>
    </div>
  );

  const { name, price, was, photo, tag, category, brand, rating, reviews } = product;

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const waMsg = encodeURIComponent(
    `Hi KodaMart 👋 I'm interested in:\n\n${name} — ₦${price.toLocaleString()}\n\nCan you confirm availability and delivery to my address in Lagos?`
  );

  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb}>
          <Link to="/">Home</Link>
          <ChevronRightIcon size={13} />
          <Link to={`/category/${category}`}>{category}</Link>
          <ChevronRightIcon size={13} />
          <span>{name}</span>
        </nav>

        {/* Main layout */}
        <div className={styles.layout}>
          {/* Gallery */}
          <div className={styles.gallery}>
            <div className={styles.mainPhoto}>
              {tag && <div className={styles.badge}><Badge kind={tag.kind}>{tag.label}</Badge></div>}
              <ProductPhoto kind={photo} size="100%" />
            </div>
            <div className={styles.thumbRow}>
              {[0, 1, 2, 3].map(i => (
                <div key={i} className={[styles.thumb, i === 0 ? styles.thumbActive : ''].join(' ')}>
                  <ProductPhoto kind={photo} size="100%" />
                </div>
              ))}
            </div>
          </div>

          {/* Buy box */}
          <div className={styles.buyBox}>
            <div className={styles.badges}>
              <Badge kind="verified">Koda Verified</Badge>
              <Badge kind="stock">In Stock · Lagos</Badge>
            </div>

            <h1 className={styles.name}>{name}</h1>

            {rating && (
              <div className={styles.rating}>
                {[1,2,3,4,5].map(n => (
                  <StarIcon key={n} size={14} filled={n <= Math.round(rating)} />
                ))}
                <span className={styles.ratingNum}>{rating.toFixed(1)}</span>
                <span className={styles.ratingCount}>({reviews} Reviews)</span>
              </div>
            )}

            <div className={styles.priceBlock}>
              <span className={styles.price}>₦{price.toLocaleString()}</span>
              {was && <span className={styles.was}>₦{was.toLocaleString()}</span>}
            </div>

            <div className={styles.ctas}>
              <Button variant="primary" size="lg" onClick={handleAdd} style={{ flex: 1 }}>
                {added ? '✓ Added To Cart' : 'Add To Cart'}
              </Button>
              <a
                href={`https://wa.me/2348012345678?text=${waMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.waBtn}
              >
                <WhatsAppIcon size={18} />
                Ask On WhatsApp
              </a>
            </div>

            {/* Trust items */}
            <div className={styles.trustItems}>
              <div className={styles.trustItem}>
                <TruckIcon size={18} />
                <span>Same-Day Delivery Across Lagos</span>
              </div>
              <div className={styles.trustItem}>
                <ShieldIcon size={18} />
                <span>One-Year Warranty, Handled By Us</span>
              </div>
              <div className={styles.trustItem}>
                <RefreshIcon size={18} />
                <span>14-Day Returns. We Pick It Up.</span>
              </div>
            </div>

            {/* Why we stock this */}
            <div className={styles.whyBox}>
              <div className={styles.whyTitle}>Why We Stock This</div>
              <p className={styles.whySub}>
                We tested three units before adding {name.split(' ')[0]} {name.split(' ')[1]} to the shelf.
                Build quality matched the spec sheet, our return rate is under 1%,
                and it's the same product we'd put in our own homes.
              </p>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section className={styles.related}>
            <h2 className={styles.relatedTitle}>More In {category}</h2>
            <div className={styles.relatedGrid}>
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
