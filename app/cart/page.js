import Link from 'next/link';
import styles from './cart.module.css';
import { products } from '@/lib/data';

export default function CartPage() {
    const cartItems = [products[0], products[1]]; // Mock cart
    const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);

    return (
        <div className={`container ${styles.cartPage}`}>
            <div className={styles.cartMain}>
                <h1>Shopping Cart</h1>
                <p className={styles.deselect}>Deselect all items</p>
                <div className={styles.priceHeader}>Price</div>

                <div className={styles.itemList}>
                    {cartItems.map(item => (
                        <div key={item.id} className={styles.cartItem}>
                            <div className={styles.itemImage}></div>
                            <div className={styles.itemInfo}>
                                <h3 className={styles.itemName}>{item.name}</h3>
                                <p className={styles.stock}>In stock</p>
                                <div className={styles.itemActions}>
                                    <select defaultValue="1">
                                        <option>Qty: 1</option>
                                        <option>Qty: 2</option>
                                    </select>
                                    <span>Delete</span>
                                    <span>Save for later</span>
                                </div>
                            </div>
                            <div className={styles.itemPrice}>₹{item.price}</div>
                        </div>
                    ))}
                </div>

                <div className={styles.subtotalRow}>
                    Subtotal ({cartItems.length} items): <b>₹{subtotal}</b>
                </div>
            </div>

            <aside className={styles.checkoutSidebar}>
                <div className={styles.checkoutBox}>
                    <div className={styles.subtotalLarge}>
                        Subtotal ({cartItems.length} items): <b>₹{subtotal}</b>
                    </div>
                    <div className={styles.giftOption}>
                        <input type="checkbox" id="gift" />
                        <label htmlFor="gift">This order contains a gift</label>
                    </div>
                    <Link href="/checkout" className={styles.checkoutBtn}>
                        Proceed to Buy
                    </Link>
                </div>
            </aside>
        </div>
    );
}
