import { Product } from '@/types';
import ProductCard from '@/components/ProductCard';
import styles from './page.module.css';
import { mockProducts } from '@/lib/mockData';

const replaceImage = (p: Product) => ({
  ...p,
  image: p.image.includes('fakestoreapi.com') 
    ? `https://placehold.co/600x600/1D342F/DAE995?text=Product+${p.id}` 
    : p.image
});

async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch('https://fakestoreapi.com/products', { next: { revalidate: 3600 } });
    if (res.ok) {
      const data: Product[] = await res.json();
      return data.map(replaceImage);
    }
  } catch (error) {
    console.error('Fetch failed, using mock data', error);
  }
  return mockProducts;
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      <header className={styles.header}>
        <h1 className={styles.title}>All Products</h1>
        <p className={styles.subtitle}>Browse our curated selection of premium goods.</p>
      </header>

      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
