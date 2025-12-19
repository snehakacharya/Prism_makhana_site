import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.backToTop}>
                <a href="#top">Back to top</a>
            </div>

            <div className={`container ${styles.footerLinks}`}>
                <div className={styles.column}>
                    <h3>Get to Know Us</h3>
                    <ul>
                        <li>About Us</li>
                        <li>Careers</li>
                        <li>Press Releases</li>
                        <li>Makhana Empire Science</li>
                    </ul>
                </div>
                <div className={styles.column}>
                    <h3>Connect with Us</h3>
                    <ul>
                        <li>Facebook</li>
                        <li>Twitter</li>
                        <li>Instagram</li>
                    </ul>
                </div>
                <div className={styles.column}>
                    <h3>Make Money with Us</h3>
                    <ul>
                        <li>Sell on Makhana Empire</li>
                        <li>Become an Affiliate</li>
                        <li>Fulfillment by Empire</li>
                        <li>Advertise Your Products</li>
                    </ul>
                </div>
                <div className={styles.column}>
                    <h3>Let Us Help You</h3>
                    <ul>
                        <li>Your Account</li>
                        <li>Returns Centre</li>
                        <li>100% Purchase Protection</li>
                        <li>Empire App Download</li>
                        <li>Help</li>
                    </ul>
                </div>
            </div>

            <div className={styles.footerBottom}>
                <div className="container">
                    <div className={styles.bottomFlex}>
                        <div className={styles.logo}>Makhana Empire</div>
                        <div className={styles.locales}>
                            <span>English</span>
                            <span>India</span>
                        </div>
                    </div>
                    <p className={styles.copy}>&copy; 2025-2026, MakhanaEmpire.com, Inc. or its affiliates</p>
                </div>
            </div>
        </footer>
    );
}
