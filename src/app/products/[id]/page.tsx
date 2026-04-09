import { Product } from '@/types';
import Link from 'next/link';
import AddToCartSection from '@/components/AddToCartSection';
import styles from './page.module.css';
import { notFound } from 'next/navigation';
import { mockProducts } from '@/lib/mockData';

const replaceImage = (p: Product) => ({
  ...p,
  image: p.image.includes('fakestoreapi.com') 
    ? `https://placehold.co/600x600/1D342F/DAE995?text=Product+${p.id}` 
    : p.image
});

async function getProduct(id: string): Promise<Product | null> {
  try {
    const res = await fetch(`https://fakestoreapi.com/products/${id}`, { next: { revalidate: 3600 } });
    if (res.ok) {
      const data: Product = await res.json();
      return replaceImage(data);
    }
  } catch (error) {
    console.error('Fetch failed, using mock data', error);
  }
  const mockProduct = mockProducts.find(p => p.id === parseInt(id));
  return mockProduct || null;
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  // Wait for the params to resolve if necessary in newest Next.js versions
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  // Generate stars based on rating
  const renderStars = (rate: number) => {
    const fullStars = Math.floor(rate);
    const hasHalfStar = rate % 1 >= 0.5;
    return (
      <span style={{ fontSize: '1.2rem', letterSpacing: '2px' }}>
        {'★'.repeat(fullStars)}
        {hasHalfStar ? '½' : ''}
        {'☆'.repeat(5 - fullStars - (hasHalfStar ? 1 : 0))}
      </span>
    );
  };

  return (
    <div className={`container ${styles.container}`}>
      <div className={styles.breadcrumb}>
        <Link href="/">Home</Link> &gt; <Link href="/products">Products</Link> &gt; <span>{product.category}</span>
      </div>

      <div className={styles.layout}>
        <div className={styles.imageWrapper}>
          <img 
            src={product.image} 
            alt={product.title} 
            className={`img-contain ${styles.image}`} 
          />
        </div>

        <div className={styles.details}>
          <div className={styles.category}>{product.category}</div>
          <h1 className={styles.title}>{product.title}</h1>
          
          <div className={styles.rating}>
            {renderStars(product.rating.rate)}
            <span className={styles.reviewsCount}>
              ({product.rating.count} reviews)
            </span>
          </div>

          <div className={styles.price}>${product.price.toFixed(2)}</div>
          
          <p className={styles.description}>{product.description}</p>
          
          <div style={{ height: '1px', background: 'var(--glass-border)', margin: '1rem 0' }}></div>

          <AddToCartSection product={product} />
        </div>
      </div>
    </div>
  );
}
