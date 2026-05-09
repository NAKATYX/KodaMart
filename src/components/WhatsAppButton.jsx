import { WhatsAppIcon } from './icons';
import styles from './WhatsAppButton.module.css';

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/2348012345678"
      target="_blank"
      rel="noopener noreferrer"
      className={styles.btn}
      aria-label="chat with us on WhatsApp"
    >
      <WhatsAppIcon size={26} />
      <span className={styles.label}>Chat With Us</span>
    </a>
  );
}
