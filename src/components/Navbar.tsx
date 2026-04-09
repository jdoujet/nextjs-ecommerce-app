"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { totalItems } = useCart();
  const pathname = usePathname();

  return (
    <nav className={`glass ${styles.navbar}`}>
      <div className={`container ${styles.navContent}`}>
        <Link href="/" className={styles.logo}>
          Kameleoon store demo
        </Link>
        <div className={styles.links}>
          <Link
            href="/products"
            className={styles.navLink}
            style={{ color: pathname.includes('/products') ? 'var(--primary)' : 'inherit' }}
          >
            Products
          </Link>
          <Link href="/checkout" className={styles.cartBtn}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            Cart
            {totalItems > 0 && <span className={styles.badge}>{totalItems}</span>}
          </Link>
        </div>
      </div>
    </nav>
  );
}
