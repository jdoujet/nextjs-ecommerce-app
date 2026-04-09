"use client";

import styles from './QuantitySelector.module.css';

interface QuantitySelectorProps {
  quantity: number;
  setQuantity: (q: number) => void;
  min?: number;
  max?: number;
}

export default function QuantitySelector({ quantity, setQuantity, min = 1, max = 99 }: QuantitySelectorProps) {
  const decrease = () => setQuantity(Math.max(min, quantity - 1));
  const increase = () => setQuantity(Math.min(max, quantity + 1));

  return (
    <div className={styles.container}>
      <span style={{ fontSize: '0.875rem', color: '#94a3b8' }}>Quantity</span>
      <div className={styles.controls}>
        <button onClick={decrease} disabled={quantity <= min} className={styles.btn} aria-label="Decrease quantity">
          -
        </button>
        <span className={styles.value}>{quantity}</span>
        <button onClick={increase} disabled={quantity >= max} className={styles.btn} aria-label="Increase quantity">
          +
        </button>
      </div>
    </div>
  );
}
