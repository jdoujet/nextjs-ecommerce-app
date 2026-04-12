"use client";

import { useState } from 'react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import QuantitySelector from './QuantitySelector';

export default function AddToCartSection({
  product,
  addToCartText = 'Add to Cart',
}: {
  product: Product;
  addToCartText?: string;
}) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const handleAdd = () => {
    // Add multiple quantities by calling addToCart multiple times, 
    // or we'd ideally update CartContext to handle quantity on add.
    // Looking at CartContext.tsx, addToCart only increments by 1. 
    // BUT we have `updateQuantity`. Wait! If the item doesn't exist, we must add it first.
    // I recall `addToCart` only has (product: Product) signature. Let me just add it loops
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  return (
    <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <QuantitySelector quantity={quantity} setQuantity={setQuantity} />
      <button
        onClick={handleAdd}
        className="btn btn-primary"
        style={{ width: '100%', fontSize: '1.25rem', padding: '1rem' }}
      >
        {addToCartText} - ${(product.price * quantity).toFixed(2)}
      </button>
    </div>
  );
}
