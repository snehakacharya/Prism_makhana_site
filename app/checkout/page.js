import styles from './checkout.module.css';

export default function CheckoutPage() {
    return (
        <div className={`container ${styles.checkoutPage}`}>
            <h1>Checkout</h1>

            <div className={styles.checkoutLayout}>
                <div className={styles.formSection}>
                    <div className={styles.step}>
                        <h3>1. Delivery Address</h3>
                        <form className={styles.addressForm}>
                            <div className={styles.row}>
                                <div className={styles.field}>
                                    <label>Full Name</label>
                                    <input type="text" placeholder="John Doe" />
                                </div>
                                <div className={styles.field}>
                                    <label>Mobile Number</label>
                                    <input type="text" placeholder="10-digit mobile number" />
                                </div>
                            </div>
                            <div className={styles.field}>
                                <label>Pincode</label>
                                <input type="text" placeholder="6 digits [0-9] PIN code" />
                            </div>
                            <div className={styles.field}>
                                <label>Flat, House no., Building, Company, Apartment</label>
                                <input type="text" />
                            </div>
                            <div className={styles.field}>
                                <label>Area, Street, Sector, Village</label>
                                <input type="text" />
                            </div>
                            <button type="button" className={styles.useAddressBtn}>Use this address</button>
                        </form>
                    </div>

                    <div className={styles.stepDisabled}>
                        <h3>2. Payment Method</h3>
                    </div>
                    <div className={styles.stepDisabled}>
                        <h3>3. Items and Delivery</h3>
                    </div>
                </div>

                <div className={styles.orderSummary}>
                    <button className={styles.placeOrderBtn}>Place Your Order</button>
                    <p className={styles.notice}>By placing your order, you agree to Makhana Empire's privacy notice and conditions of use.</p>
                    <hr />
                    <h3>Order Summary</h3>
                    <div className={styles.summaryRow}>
                        <span>Items:</span>
                        <span>₹448.00</span>
                    </div>
                    <div className={styles.summaryRow}>
                        <span>Delivery:</span>
                        <span>₹40.00</span>
                    </div>
                    <div className={styles.summaryRowTotal}>
                        <span>Order Total:</span>
                        <span>₹488.00</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
