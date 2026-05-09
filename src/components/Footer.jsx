import { Link } from 'react-router-dom';
import Logo from './Logo';
import styles from './Footer.module.css';

const COLS = [
  {
    title: 'shop',
    links: [
      { label: 'phones',    to: '/category/phones' },
      { label: 'audio',     to: '/category/audio' },
      { label: 'computing', to: '/category/computing' },
      { label: 'tv',        to: '/category/tv' },
      { label: 'kitchen',   to: '/category/kitchen' },
    ],
  },
  {
    title: 'support',
    links: [
      { label: 'delivery info', to: '/' },
      { label: 'returns',       to: '/' },
      { label: 'whatsapp us',   href: 'https://wa.me/2348012345678' },
      { label: 'contact',       to: '/' },
    ],
  },
  {
    title: 'company',
    links: [
      { label: 'about kodamart', to: '/about' },
      { label: 'how we curate',  to: '/about' },
      { label: 'careers',        to: '/' },
      { label: 'press',          to: '/' },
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
              curated electronics and household goods, owned and shipped by us. lagos-based. nationwide by 2027.
            </p>
            <a href="https://wa.me/2348012345678" className={styles.waLink} target="_blank" rel="noopener noreferrer">
              whatsapp us →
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
          <span>© 2026 tckova limited · kodamart.ng</span>
          <span>lagos, nigeria</span>
        </div>
      </div>
    </footer>
  );
}
