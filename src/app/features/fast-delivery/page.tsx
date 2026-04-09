import Link from 'next/link';
import styles from '../feature.module.css';

export default function FastDeliveryPage() {
  return (
    <div className={`container ${styles.container}`}>
      <Link href="/" className={styles.backLink}>
        &larr; Back to Home
      </Link>
      
      <div className={styles.icon}>🚀</div>
      <h1 className={styles.title}>Fast Delivery</h1>
      
      <div className={`glass ${styles.content}`} style={{ padding: '3rem' }}>
        <p>
          Nobody likes waiting for their new gear. At Kameleoon Store, our logistics network is optimized 
          so that your purchases go from our warehouse to your doorstep in record time.
        </p>
        
        <h2>How We Do It</h2>
        <br/>
        <ul>
          <li><strong>Same-Day Dispatch:</strong> Orders placed before 2 PM are picked, packed, and shipped the exact same day.</li>
          <li><strong>Strategic Warehousing:</strong> We utilize localized fulfillment centers so your package doesn't have to cross the country if it doesn't need to.</li>
          <li><strong>Real-Time Tracking:</strong> From the moment it leaves our hands, you have access to live location tracking and precise ETA updates.</li>
        </ul>

        <p>
          We partner exclusively with premium couriers ensuring that when we say "fast," we mean exactly that. Shop easily, knowing your items will arrive swiftly.
        </p>
      </div>
    </div>
  );
}
