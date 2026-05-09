import { Link } from 'react-router-dom';
import Button from '../components/atoms/Button';
import styles from './About.module.css';

export default function About() {
  return (
    <main>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.eyebrow}>About KodaMart</div>
          <h1 className={styles.heroTitle}>We Chose Every Single Thing On This Shelf.</h1>
          <p className={styles.heroSub}>
            A Lagos team. Every product on the shelf is bought, tested, and shipped by us.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className={styles.story}>
        <div className={styles.storyInner}>
          <div className={styles.storyText}>
            <div className={styles.eyebrowDark}>The Problem We're Solving</div>
            <h2 className={styles.storyTitle}>The Big Marketplaces Have A Million Products. You Can't Trust Most Of Them.</h2>
            <p className={styles.storyBody}>
              The big marketplaces aggregate thousands of sellers. Nobody's checking if that iPhone is genuine, if that blender will last six months, or if anyone will pick up the phone when something goes wrong.
            </p>
            <p className={styles.storyBody} style={{ marginTop: 16 }}>
              We built KodaMart to be the opposite. A few hundred products. Every one tested. Everything we sell, we own. When something breaks, you call us, not a random seller who's disappeared.
            </p>
          </div>
          <div className={styles.storyVisual}>
            <svg viewBox="0 0 300 300" style={{ width: '100%', maxWidth: 320 }}>
              <rect x="0" y="0" width="300" height="300" rx="24" fill="#FFF5E6" />
              <line x1="40" y1="120" x2="110" y2="120" stroke="#FF8A00" strokeWidth="20" strokeLinecap="round" />
              <line x1="65" y1="150" x2="110" y2="150" stroke="#FF8A00" strokeWidth="20" strokeLinecap="round" />
              <line x1="88" y1="180" x2="110" y2="180" stroke="#FF8A00" strokeWidth="20" strokeLinecap="round" />
              <circle cx="190" cy="150" r="95" fill="#FF8A00" />
              <rect x="162" y="88" width="18" height="124" fill="#fff" />
              <line x1="180" y1="150" x2="260" y2="93" stroke="#fff" strokeWidth="20" strokeLinecap="round" />
              <line x1="180" y1="150" x2="260" y2="207" stroke="#fff" strokeWidth="20" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </section>

      {/* Three pillars */}
      <section className={styles.pillars}>
        <div className={styles.pillarsInner}>
          <div className={styles.eyebrowDark}>How We Work</div>
          <h2 className={styles.pillarsTitle}>Three Things We Will Never Compromise On</h2>
          <div className={styles.pillarsGrid}>
            {[
              {
                icon: '→→→',
                label: 'Delivery',
                body: 'We deliver same-day across Lagos. Every order is confirmed on WhatsApp before it leaves our warehouse. No hidden delays, no vague "in transit" updates.',
              },
              {
                icon: 'K',
                label: 'Trust',
                body: "We own everything we sell. There are no third-party sellers on KodaMart. That means no counterfeits, no grey-market units, no 'sold by marketplace_seller_3472'.",
              },
              {
                icon: '●',
                label: 'Sorted',
                body: "We sort every product before it reaches the shelf. Nothing is stocked unless we'd put it in our own home. Small catalog by design. Fewer choices, all of them good.",
              },
            ].map(p => (
              <div key={p.label} className={styles.pillar}>
                <div className={styles.pillarIcon}>{p.icon}</div>
                <h3 className={styles.pillarLabel}>{p.label}</h3>
                <p className={styles.pillarBody}>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>Ready To Shop Things You Can Actually Trust?</h2>
          <div className={styles.ctaBtns}>
            <Link to="/category/phones"><Button variant="primary" size="lg">Shop Phones</Button></Link>
            <Link to="/category/audio"><Button variant="ghost" size="lg">Shop Audio</Button></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
