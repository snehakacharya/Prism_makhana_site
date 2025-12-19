import Link from 'next/link';
import styles from './page.module.css';
import { products } from '@/lib/data';

export default function Home() {
  const trendingProducts = products.slice(0, 4);
  const bestSellers = products.slice(2, 6);

  return (
    <div className={styles.home}>
      {/* Hero Banner */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h2>Healthy Snacking, Rediscovered</h2>
          <p>Get up to 40% off on our Premium Combo Packs. Pure. Crunchy. Delicious.</p>
          <Link href="/products" className="btn-primary">Shop All Flavors</Link>
        </div>
      </section>

      {/* Categories Grid (Overlapping Hero like Amazon) */}
      <div className={`container ${styles.contentWrapper}`}>
        <div className={styles.categoryGrid}>
          <div className={styles.categoryCard}>
            <h3>Roasted Classics</h3>
            <div className={styles.catImage} style={{ backgroundColor: '#e3f2fd' }}></div>
            <Link href="/products?category=Roasted">See more</Link>
          </div>
          <div className={styles.categoryCard}>
            <h3>Spicy Flavors</h3>
            <div className={styles.catImage} style={{ backgroundColor: '#ffebee' }}></div>
            <Link href="/products?category=Flavored">Shop now</Link>
          </div>
          <div className={styles.categoryCard}>
            <h3>Premium Packs</h3>
            <div className={styles.catImage} style={{ backgroundColor: '#f1f8e9' }}></div>
            <Link href="/products?category=Premium">Explore all</Link> Best quality
          </div>
          <div className={styles.categoryCard}>
            <h3>New Arrivals</h3>
            <div className={styles.catImage} style={{ backgroundColor: '#fff3e0' }}></div>
            <Link href="/products">Check deal</Link>
          </div>
        </div>

        {/* Product Scroll Section */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h3>Trending Now</h3>
            <Link href="/products">View all</Link>
          </div>
          <div className={styles.productScroll}>
            {trendingProducts.map(product => (
              <Link href={`/product/${product.id}`} key={product.id} className={styles.scrollItem}>
                <div className={styles.productImagePlaceholder}></div>
                <h4>{product.name}</h4>
                <div className={styles.rating}>
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                  <span className={styles.reviewCount}>{product.reviews}</span>
                </div>
                <p className={styles.price}>
                  <span className={styles.currency}>₹</span>
                  {product.price}
                  <span className={styles.oldPrice}>₹{product.originalPrice}</span>
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Best Sellers Section */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h3>Our Best Sellers</h3>
          </div>
          <div className={styles.bestSellersGrid}>
            {bestSellers.map(product => (
              <div key={product.id} className={styles.bestSellerCard}>
                <div className={styles.bsImage}></div>
                <div className={styles.bsInfo}>
                  <h4>{product.name}</h4>
                  <p className={styles.price}>₹{product.price}</p>
                  <button className={styles.addToCartBtn}>Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
