import { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { WhatsAppIcon, CloseIcon, MinusIcon, PlusIcon } from './icons';
import ProductPhoto from './ProductPhoto';
import Button from './atoms/Button';
import styles from './CartDrawer.module.css';

function buildWhatsAppMessage(items, total) {
  const lines = items.map(i => `• ${i.name} × ${i.qty} = ₦${(i.price * i.qty).toLocaleString()}`).join('\n');
  return encodeURIComponent(
    `hello kodamart 👋\n\ni'd like to order:\n${lines}\n\ntotal: ₦${total.toLocaleString()}\n\nplease confirm delivery to my address in lagos.`
  );
}

export default function CartDrawer() {
  const { items, count, total, open, setOpen, removeItem, updateQty } = useCart();

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const handleCheckout = () => {
    const msg = buildWhatsAppMessage(items, total);
    window.open(`https://wa.me/2348012345678?text=${msg}`, '_blank');
  };

  return (
    <>
      <div
        className={[styles.backdrop, open ? styles.backdropOpen : ''].join(' ')}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <aside className={[styles.drawer, open ? styles.drawerOpen : ''].join(' ')} aria-label="shopping cart">
        <div className={styles.header}>
          <h3 className={styles.title}>your cart {count > 0 && <span className={styles.count}>{count}</span>}</h3>
          <button className={styles.closeBtn} onClick={() => setOpen(false)} aria-label="close cart">
            <CloseIcon size={18} />
          </button>
        </div>

        <div className={styles.body}>
          {items.length === 0 ? (
            <div className={styles.empty}>
              <div className={styles.emptyTitle}>your cart is empty.</div>
              <div className={styles.emptySub}>we only stock things once we've tested them — go pick something good.</div>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className={styles.item}>
                <div className={styles.itemPhoto}>
                  <ProductPhoto kind={item.photo} />
                </div>
                <div className={styles.itemInfo}>
                  <div className={styles.itemName}>{item.name}</div>
                  <div className={styles.itemPrice}>₦{item.price.toLocaleString()}</div>
                  <div className={styles.itemControls}>
                    <button className={styles.qtyBtn} onClick={() => updateQty(item.id, item.qty - 1)} aria-label="decrease">
                      <MinusIcon size={13} />
                    </button>
                    <span className={styles.qty}>{item.qty}</span>
                    <button className={styles.qtyBtn} onClick={() => updateQty(item.id, item.qty + 1)} aria-label="increase">
                      <PlusIcon size={13} />
                    </button>
                    <button className={styles.removeBtn} onClick={() => removeItem(item.id)}>remove</button>
                  </div>
                </div>
                <div className={styles.itemTotal}>₦{(item.price * item.qty).toLocaleString()}</div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.totalRow}>
              <span className={styles.totalLabel}>total</span>
              <span className={styles.totalAmount}>₦{total.toLocaleString()}</span>
            </div>
            <Button variant="primary" size="lg" onClick={handleCheckout} style={{ width: '100%' }}>
              <WhatsAppIcon size={18} />
              checkout on whatsapp
            </Button>
            <p className={styles.note}>
              we'll confirm your order on whatsapp. delivery in 90 mins across lagos.
            </p>
          </div>
        )}
      </aside>
    </>
  );
}
