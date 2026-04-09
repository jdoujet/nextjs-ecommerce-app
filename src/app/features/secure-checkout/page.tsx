import Link from 'next/link';
import styles from '../feature.module.css';

export default function SecureCheckoutPage() {
  return (
    <div className={`container ${styles.container}`}>
      <Link href="/" className={styles.backLink}>
        &larr; Back to Home
      </Link>
      
      <div className={styles.icon}>🛡️</div>
      <h1 className={styles.title}>Secure Checkout</h1>
      
      <div className={`glass ${styles.content}`} style={{ padding: '3rem' }}>
        <p>
          Your privacy and financial security are paramount. Kameleoon Store utilizes state-of-the-art encryption 
          methods to ensure that your data is bulletproof.
        </p>
        
        <h2>Our Security Infrastructure</h2>
        <br/>
        <ul>
          <li><strong>End-to-End Encryption:</strong> All transactions are protected by 256-bit SSL encryption. Data is scrambled before it even leaves your device.</li>
          <li><strong>Zero Data Retention:</strong> We never store your full credit card information on our servers. Transactions are handled strictly via certified tokenization.</li>
          <li><strong>Fraud Prevention:</strong> AI-powered fraud detection instantly flags suspicious activity, protecting both our store and your wallet.</li>
        </ul>

        <p>
          Enjoy total peace of mind every time you hit "Proceed to Checkout." Experience seamless shopping without ever compromising your data.
        </p>
      </div>
    </div>
  );
}
