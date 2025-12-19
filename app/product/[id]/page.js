import { products } from '@/lib/data';
import Link from 'next/link';
import styles from './product.module.css';

export default function ProductDetail({ params }) {
    const product = products.find(p => p.id === parseInt(params.id));

    if (!product) {
        return <div className="container">Product not found</div>;
    }

    return (
        <div className={`container ${styles.productPage}`}>
            <nav className={styles.breadcrumb}>
                <Link href="/products">Makhana</Link> &gt; <Link href={`/products?category=${product.category}`}>{product.category}</Link>
            </nav>

            <div className={styles.productLayout}>
                {/* Left: Images */}
                <div className={styles.imageSection}>
                    <div className={styles.mainImage}></div>
                    <div className={styles.thumbnails}>
                        <div className={styles.thumb}></div>
                        <div className={styles.thumb}></div>
                        <div className={styles.thumb}></div>
                    </div>
                </div>

                {/* Center: Info */}
                <div className={styles.infoSection}>
                    <h1 className={styles.title}>{product.name}</h1>
                    <p className={styles.brand}>Brand: Makhana Empire</p>

                    <div className={styles.ratingBar}>
                        <span>{product.rating} ★★★★☆</span>
                        <span className={styles.reviewLinks}>{product.reviews} ratings | 200+ answered questions</span>
                    </div>

                    <div className={styles.priceSection}>
                        <p className={styles.discount}>-20% <span className={styles.priceLarge}>₹{product.price}</span></p>
                        <p className={styles.mrp}>M.R.P.: <span>₹{product.originalPrice}</span></p>
                        <p className={styles.taxes}>Inclusive of all taxes</p>
                    </div>

                    <div className={styles.features}>
                        <h3>About this item</h3>
                        <ul>
                            {product.features.map((feature, i) => (
                                <li key={i}>{feature}</li>
                            ))}
                            <li>{product.description}</li>
                        </ul>
                    </div>
                </div>

                {/* Right: Buy Box */}
                <div className={styles.buyBox}>
                    <div className={styles.buyPrice}>₹{product.price}</div>
                    <p className={styles.deliveryInfo}>
                        FREE delivery <b>Tomorrow</b>. Order within 10 hrs 20 mins.
                    </p>
                    <div className={styles.status}>In stock</div>

                    <div className={styles.quantity}>
                        <label>Quantity: </label>
                        <select>
                            <option>1</option>
                            <option>2</option>
                            <option>3</option>
                        </select>
                    </div>

                    <button className={styles.addCartBtn}>Add to Cart</button>
                    <button className={styles.buyNowBtn}>Buy Now</button>

                    <div className={styles.secureLink}>Secure transaction</div>
                </div>
            </div>
        </div>
    );
}
