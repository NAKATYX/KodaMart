import { useNavigate } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../data/products';
import ProductCard from '../components/ProductCard';
import Button from '../components/atoms/Button';
import { TruckIcon, ShieldIcon, RefreshIcon } from '../components/icons';
import styles from './Home.module.css';

const FEATURED = PRODUCTS.filter(p => p.tag).slice(0, 4);
const PICKS    = PRODUCTS.filter(p => !p.tag).slice(0, 4);

export default function Home() {
  const navigate = useNavigate();

  return (
    <main>
      <Hero navigate={navigate} />
      <CategoryRail navigate={navigate} />
      <FeaturedSection navigate={navigate} />
      <TrustStrip />
      <ThisWeeksPicksSection navigate={navigate} />
      <Newsletter />
    </main>
  );
}

function Hero({ navigate }) {
  return (
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.heroContent}>
          <div className={styles.eyebrow}>delivery · trust · sorted</div>
          <h1 className={styles.heroHeadline}>
            kodamart exists so every shopper{' '}
            <span className={styles.heroAccent}>can buy without worry.</span>
          </h1>
          <p className={styles.heroSub}>
            every product, sorted by us. tested, trusted, owned end-to-end. that's how shopping should feel: comfortable.
          </p>
          <div className={styles.heroCtas}>
            <Button variant="primary" size="lg" onClick={() => navigate('/category/phones')}>
              shop comfortable
            </Button>
            <Button variant="onPlum" size="lg" onClick={() => navigate('/about')}>
              see how we sort
            </Button>
          </div>
        </div>
        <div className={styles.heroMark}>
          <DeliveryKMark />
        </div>
      </div>
    </section>
  );
}

function DeliveryKMark() {
  return (
    <svg viewBox="0 0 200 200" className={styles.markSvg}>
      {/* speed lines */}
      <line x1="14" y1="76" x2="56" y2="76" stroke="#FF8A00" strokeWidth="12" strokeLinecap="round" className={styles.line1} />
      <line x1="26" y1="100" x2="56" y2="100" stroke="#FF8A00" strokeWidth="12" strokeLinecap="round" className={styles.line2} />
      <line x1="38" y1="124" x2="56" y2="124" stroke="#FF8A00" strokeWidth="12" strokeLinecap="round" className={styles.line3} />
      {/* disc */}
      <circle cx="120" cy="100" r="72" fill="#FF8A00" />
      {/* K */}
      <rect x="97" y="52" width="14" height="96" fill="#fff" />
      <line x1="111" y1="100" x2="168" y2="56" stroke="#fff" strokeWidth="16" strokeLinecap="round" />
      <line x1="111" y1="100" x2="168" y2="144" stroke="#fff" strokeWidth="16" strokeLinecap="round" />
    </svg>
  );
}

function CategoryRail({ navigate }) {
  return (
    <div className={styles.catRail}>
      <div className={styles.catRailInner}>
        {CATEGORIES.map(c => (
          <button key={c.id} className={styles.catPill} onClick={() => navigate(`/category/${c.id}`)}>
            {c.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function FeaturedSection({ navigate }) {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <div>
          <div className={styles.eyebrowDark}>koda picks</div>
          <h2 className={styles.sectionTitle}>hand-picked this week</h2>
        </div>
        <button className={styles.seeAll} onClick={() => navigate('/category/phones')}>see everything →</button>
      </div>
      <div className={styles.grid4}>
        {FEATURED.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}

function TrustStrip() {
  const items = [
    { icon: <TruckIcon size={24} />, label: 'same-day delivery', sub: 'we deliver same-day across lagos. orders confirmed on whatsapp.' },
    { icon: <ShieldIcon size={24} />, label: 'no counterfeits, ever', sub: 'we own everything on the shelf. every item is sourced from authorized distributors and tested before we stock it.' },
    { icon: <RefreshIcon size={24} />, label: '14-day returns', sub: 'something not right? we pick it up and sort you out.' },
  ];
  return (
    <section className={styles.trustStrip}>
      <div className={styles.trustInner}>
        {items.map(it => (
          <div key={it.label} className={styles.trustItem}>
            <div className={styles.trustIcon}>{it.icon}</div>
            <div className={styles.trustLabel}>{it.label}</div>
            <div className={styles.trustSub}>{it.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ThisWeeksPicksSection({ navigate }) {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <div>
          <div className={styles.eyebrowDark}>freshly stocked</div>
          <h2 className={styles.sectionTitle}>new on the shelf</h2>
        </div>
        <button className={styles.seeAll} onClick={() => navigate('/category/phones')}>see everything →</button>
      </div>
      <div className={styles.grid4}>
        {PICKS.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section className={styles.newsletter}>
      <div className={styles.newsletterInner}>
        <div className={styles.eyebrow} style={{ color: '#FFBE5C' }}>get the curator's note</div>
        <h2 className={styles.newsletterTitle}>know when we stock something new.</h2>
        <p className={styles.newsletterSub}>
          we email once a week at most. what's new, what sold out, and why we chose it.
        </p>
        <form className={styles.newsletterForm} onSubmit={e => { e.preventDefault(); alert('subscribed. thanks!'); }}>
          <input
            type="email"
            required
            placeholder="your email · we don't share it."
            className={styles.newsletterInput}
          />
          <Button variant="primary" type="submit">keep me posted</Button>
        </form>
      </div>
    </section>
  );
}
