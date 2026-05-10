import styles from './TopBanner.module.css';

export default function TopBanner() {
  return (
    <div className={styles.banner}>
      <div className={styles.content}>
        <span className={styles.text}>Same-Day Delivery Across Lagos · 14-Day Returns · Pay On WhatsApp</span>
      </div>
      <div className={styles.links}>
        <a href="#" className={styles.link}>Track Order</a>
        <span className={styles.divider}>·</span>
        <a href="#" className={styles.link}>Help</a>
        <span className={styles.divider}>·</span>
        <button className={styles.link} title="Currency selector">NGN ₦</button>
      </div>
    </div>
  );
}
