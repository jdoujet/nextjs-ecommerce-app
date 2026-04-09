"use client";

import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import QuantitySelector from '@/components/QuantitySelector';
import styles from './page.module.css';

export default function CheckoutPage() {
  const { cart, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className={`container ${styles.container}`}>
        <div className={styles.emptyState}>
          <div className={styles.emptyStateIcon}>🛒</div>
          <h1 className={styles.emptyStateTitle}>Your cart is empty</h1>
          <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>
            Looks like you haven't added anything to your cart yet.
          </p>
          <Link href="/products" className="btn btn-primary">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  const handleCheckout = () => {
    alert('Mock Checkout Successful! Thanks for shopping.');
    clearCart();
  };

  return (
    <div className={`container ${styles.container}`}>
      <header className={styles.header}>
        <h1 className={styles.title}>Your Cart</h1>
      </header>

      <div className={styles.layout}>
        <div className={styles.cartList}>
          {cart.map((item) => (
            <div key={item.product.id} className={styles.cartItem}>
              <div className={styles.itemImageWrapper}>
                <img 
                  src={item.product.image} 
                  alt={item.product.title} 
                  className={`img-contain ${styles.itemImage}`} 
                />
              </div>
              <div className={styles.itemDetails}>
                <Link href={`/products/${item.product.id}`} className={styles.itemTitle}>
                  {item.product.title}
                </Link>
                <div className={styles.itemPrice}>${item.product.price.toFixed(2)}</div>
                <div className={styles.itemActions}>
                  <QuantitySelector 
                    quantity={item.quantity} 
                    setQuantity={(q) => updateQuantity(item.product.id, q)} 
                    min={1}
                  />
                  <button 
                    onClick={() => removeFromCart(item.product.id)}
                    className={styles.removeBtn}
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div style={{ fontWeight: 800, fontSize: '1.25rem' }}>
                ${(item.product.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.summary}>
          <h2 className={styles.summaryTitle}>Order Summary</h2>
          <div className={styles.summaryRow}>
            <span>Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Tax</span>
            <span>Calculated at checkout</span>
          </div>
          <div className={styles.summaryTotal}>
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          
          <button 
            className="btn btn-primary" 
            style={{ width: '100%', marginTop: '2rem', padding: '1rem', fontSize: '1.25rem' }}
            onClick={handleCheckout}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
