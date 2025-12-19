"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './products.module.css';
import { categories } from '@/lib/data';

export default function ProductsPage({ searchParams }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const categoryParam = searchParams.category || 'All';
    const queryParam = searchParams.search || '';

    useEffect(() => {
        async function fetchProducts() {
            setLoading(true);
            const res = await fetch(`/api/products?category=${categoryParam}&search=${queryParam}`);
            const data = await res.json();
            setProducts(data);
            setLoading(false);
        }
        fetchProducts();
    }, [categoryParam, queryParam]);

    return (
        <div className={`container ${styles.productsLayout}`}>
            {/* Sidebar Filters */}
            <aside className={styles.sidebar}>
                <div className={styles.filterSection}>
                    <h3>Department</h3>
                    <ul>
                        {categories.map(cat => (
                            <li key={cat}>
                                <Link
                                    href={`/products?category=${cat}`}
                                    className={categoryParam === cat ? styles.activeFilter : ''}
                                >
                                    {cat}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className={styles.filterSection}>
                    <h3>Customer Review</h3>
                    <ul className={styles.starsFilter}>
                        <li><span>★★★★</span>☆ & Up</li>
                        <li><span>★★★</span>☆☆ & Up</li>
                        <li><span>★★</span>☆☆☆ & Up</li>
                    </ul>
                </div>

                <div className={styles.filterSection}>
                    <h3>Price</h3>
                    <ul>
                        <li>Under ₹200</li>
                        <li>₹200 - ₹500</li>
                        <li>Over ₹500</li>
                    </ul>
                </div>
            </aside>

            {/* Main Content */}
            <main className={styles.mainContent}>
                <div className={styles.resultsBar}>
                    <p>{products.length} results for <span>"{categoryParam !== 'All' ? categoryParam : queryParam || 'All Products'}"</span></p>
                    <div className={styles.sort}>
                        <select>
                            <option>Sort by: Featured</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                            <option>Avg. Customer Review</option>
                        </select>
                    </div>
                </div>

                {loading ? (
                    <div className={styles.loading}>Loading products...</div>
                ) : (
                    <div className={styles.grid}>
                        {products.map(product => (
                            <div key={product.id} className={styles.productCard}>
                                <Link href={`/product/${product.id}`}>
                                    <div className={styles.imageBox}></div>
                                    <div className={styles.info}>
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
                                        <p className={styles.delivery}>Get it by <b>Tomorrow</b></p>
                                        <button className={styles.addToCartSmall}>Add to Cart</button>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
