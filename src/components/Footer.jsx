import { Link } from 'react-router-dom';
import Logo from './Logo';
import styles from './Footer.module.css';

const COLS = [
  {
    title: 'Shop',
    links: [
      { label: 'Phones',    to: '/category/phones' },
      { label: 'Audio',     to: '/category/audio' },
      { label: 'Computing', to: '/category/computing' },
      { label: 'TV',        to: '/category/tv' },
      { label: 'Kitchen',   to: '/category/kitchen' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Delivery Info', to: '/' },
      { label: 'Returns',       to: '/' },
      { label: 'WhatsApp Us',   href: 'https://wa.me/2348012345678' },
      { label: 'Contact',       to: '/' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About KodaMart', to: '/about' },
      { label: 'How We Curate',  to: '/about' },
      { label: 'Careers',        to: '/' },
      { label: 'Press',          to: '/' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Logo size={34} onPlum />
            <p className={styles.tagline}>
              Curated electronics and household goods, owned and shipped by us. Lagos-based. Nationwide by 2027.
            </p>
            <a href="https://wa.me/2348012345678" className={styles.waLink} target="_blank" rel="noopener noreferrer">
              WhatsApp Us →
            </a>
          </div>

          {COLS.map(col => (
            <div key={col.title}>
              <div className={styles.colTitle}>{col.title}</div>
              <ul className={styles.colList}>
                {col.links.map(l => (
                  <li key={l.label}>
                    {l.href
                      ? <a href={l.href} className={styles.colLink} target="_blank" rel="noopener noreferrer">{l.label}</a>
                      : <Link to={l.to} className={styles.colLink}>{l.label}</Link>
                    }
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.bottom}>
          <span>© 2026 Tckova Limited · KodaMart.ng</span>
          <span>Lagos, Nigeria</span>
        </div>
      </div>
    </footer>
  );
}
