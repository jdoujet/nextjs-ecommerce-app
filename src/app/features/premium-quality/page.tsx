import Link from 'next/link';
import styles from '../feature.module.css';

export default function PremiumQualityPage() {
  return (
    <div className={`container ${styles.container}`}>
      <Link href="/" className={styles.backLink}>
        &larr; Back to Home
      </Link>
      
      <div className={styles.icon}>✨</div>
      <h1 className={styles.title}>Premium Quality</h1>
      
      <div className={`glass ${styles.content}`} style={{ padding: '3rem' }}>
        <p>
          At Kameleoon Store, quality isn't just a buzzword—it's the core of everything we do. 
          When we say "Premium Quality," we mean rigorous standards applied to every single product in our catalog.
        </p>
        
        <h2>Our Quality Promise</h2>
        <br/>
        <ul>
          <li><strong>Hand-Vetted Sourcing:</strong> Every product is physically inspected before being added to our store layout.</li>
          <li><strong>Sustainable Materials:</strong> We prioritize items built from sustainable, long-lasting fabrics and metals.</li>
          <li><strong>Longevity Tested:</strong> We select jewelry that won't tarnish easily and clothing that survives the elements and time.</li>
        </ul>

        <p>
          You shouldn't have to guess whether an item will last. We take the guesswork out of the equation so you can shop with absolute confidence.
        </p>
      </div>
    </div>
  );
}
