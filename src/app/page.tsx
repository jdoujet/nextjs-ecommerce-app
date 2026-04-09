import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.hero}>
        <h1 className={styles.title}>
          Experience Next-Gen Shopping
        </h1>
        <p className={styles.subtitle}>
          Discover curated collections designed for modern living. Elevate your everyday with premium products and seamless checkout.
        </p>

        <div className={styles.ctaWrapper}>
          <Link href="/products" className="btn btn-primary btnLarge">
            Shop the Collection
          </Link>
        </div>
      </main>

      <div className={styles.featuresGrid}>
        <Link href="/features/premium-quality" className={`glass ${styles.featureCard}`} style={{ textDecoration: 'none' }}>
          <div className={styles.featureIcon}>✨</div>
          <h3 className={styles.featureTitle}>Premium Quality</h3>
          <p className={styles.featureDesc}>Hand-picked items that meet our highest standards of quality.</p>
        </Link>
        <Link href="/features/fast-delivery" className={`glass ${styles.featureCard}`} style={{ textDecoration: 'none' }}>
          <div className={styles.featureIcon}>🚀</div>
          <h3 className={styles.featureTitle}>Fast Delivery</h3>
          <p className={styles.featureDesc}>Get your products delivered to your door in record time.</p>
        </Link>
        <Link href="/features/secure-checkout" className={`glass ${styles.featureCard}`} style={{ textDecoration: 'none' }}>
          <div className={styles.featureIcon}>🛡️</div>
          <h3 className={styles.featureTitle}>Secure Checkout</h3>
          <p className={styles.featureDesc}>Your payments are safe and encrypted for your peace of mind.</p>
        </Link>
      </div>
    </div>
  );
}
