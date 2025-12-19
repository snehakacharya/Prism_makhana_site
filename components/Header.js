import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
    return (
        <header className={styles.header}>
            {/* Upper Header: Logo, Search, Account, Cart */}
            <div className={styles.mainHeader}>
                <div className={`container ${styles.headerContent}`}>
                    <Link href="/" className={styles.logo}>
                        <h1>Makhana<span>Empire</span></h1>
                    </Link>

                    <div className={styles.searchContainer}>
                        <input
                            type="text"
                            placeholder="Search for flavors, packs, and more..."
                            className={styles.searchInput}
                        />
                        <button className={styles.searchButton}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                        </button>
                    </div>

                    <div className={styles.navLinks}>
                        <div className={styles.navItem}>
                            <span className={styles.navLabel}>Hello, Sign in</span>
                            <span className={styles.navBold}>Account & Lists</span>
                        </div>
                        <div className={styles.navItem}>
                            <span className={styles.navLabel}>Returns</span>
                            <span className={styles.navBold}>& Orders</span>
                        </div>
                        <Link href="/cart" className={styles.cartLink}>
                            <div className={styles.cartIcon}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                                <span className={styles.cartCount}>0</span>
                            </div>
                            <span className={styles.navBold}>Cart</span>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Lower Header: Mega Menu / Categories */}
            <nav className={styles.subHeader}>
                <div className={`container ${styles.subHeaderContent}`}>
                    <div className={styles.megaMenuTrigger}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                        <span>All Categories</span>
                    </div>
                    <ul className={styles.navTabs}>
                        <li><Link href="/products?category=Roasted">Roasted</Link></li>
                        <li><Link href="/products?category=Flavored">Flavored</Link></li>
                        <li><Link href="/products?category=Premium">Premium</Link></li>
                        <li><Link href="/deals">Today's Deals</Link></li>
                        <li><Link href="/combos">Combo Packs</Link></li>
                        <li><Link href="/wholesale">Wholesale</Link></li>
                    </ul>
                    <div className={styles.promo}>
                        New: Peri-Peri Extra Spicy! Shop Now
                    </div>
                </div>
            </nav>
        </header>
    );
}
