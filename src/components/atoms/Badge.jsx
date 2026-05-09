import styles from './Badge.module.css';

const KINDS = { sale: 'sale', new: 'new', verified: 'verified', stock: 'stock', out: 'out' };

export default function Badge({ children, kind = 'stock' }) {
  return (
    <span className={[styles.badge, styles[KINDS[kind] || 'stock']].join(' ')}>
      {children}
    </span>
  );
}
