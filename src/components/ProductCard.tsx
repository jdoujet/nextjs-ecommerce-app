"use client";

import Link from 'next/link';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
  addToCartText?: string;
}

export default function ProductCard({ product, addToCartText = "Add to Cart" }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to the PDP when clicking add to cart
    addToCart(product);
  };

  return (
    <div className={`glass ${styles.card}`}>
      <Link href={`/products/${product.id}`} style={{ display: 'block' }}>
        <div className={styles.imageContainer}>
          <img
            src={product.image}
            alt={product.title}
            className={`img-contain ${styles.image}`}
            loading="lazy"
          />
        </div>
      </Link>
      <div className={styles.content}>
        <span className={styles.category}>{product.category}</span>
        <Link href={`/products/${product.id}`} className={styles.title} title={product.title}>
          {product.title}
        </Link>
        <div className={styles.footer}>
          <span className={styles.price}>${product.price.toFixed(2)}</span>
          <button onClick={handleAddToCart} className={`btn btn-primary ${styles.addBtn}`}>
            {addToCartText}
          </button>
        </div>
      </div>
    </div>
  );
}
