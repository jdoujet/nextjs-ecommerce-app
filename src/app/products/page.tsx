import { Product } from '@/types';
import ProductCard from '@/components/ProductCard';
import styles from './page.module.css';
import { mockProducts } from '@/lib/mockData';
import { getEcommerceVariables } from '@/lib/kameleoon';

async function getProducts(): Promise<Product[]> {
  // Use guaranteed mock data with matching images
  return mockProducts;
}

export default async function ProductsPage() {
  const products = await getProducts();

  const { addToCartText, variationKey } = await getEcommerceVariables();

  const plpVariationClass = variationKey === 'variation_1' ? styles.gridVariation1 : styles.grid;

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      <header className={styles.header}>
        <h1 className={styles.title}>All Products</h1>
        <p className={styles.subtitle}>Browse our curated selection of premium goods.</p>
      </header>

      <div className={plpVariationClass}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCartText={addToCartText}
          />
        ))}
      </div>
    </div>
  );
}
