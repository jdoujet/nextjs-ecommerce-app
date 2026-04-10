import { cookies } from 'next/headers';
import { Product } from '@/types';
import ProductCard from '@/components/ProductCard';
import styles from './page.module.css';
import { mockProducts } from '@/lib/mockData';
import { getKameleoonClient } from '@/lib/kameleoon';

async function getProducts(): Promise<Product[]> {
  // Use guaranteed mock data with matching images
  return mockProducts;
}

export default async function ProductsPage() {
  const products = await getProducts();
  const cookieStore = await cookies();
  const cookieString = cookieStore.toString();

  // Create mock request/response for Kameleoon SDK
  const req = { headers: { cookie: cookieString } };
  const res = { setHeader: () => { }, getHeader: () => null };

  const client = await getKameleoonClient();
  const visitorCode = client.getVisitorCode({
    request: req as any,
    response: res as any,
  });

  const variations = client.getVariations({
    visitorCode,
    onlyActive: true,
  });

  let plpVariationClass = styles.grid; // default
  let addToCartText = 'Add to Cart'; // default

  const featureFlag = variations.get('demo_ecommerce_site');
  if (featureFlag) {
    if (featureFlag.key === 'variation_1') {
      plpVariationClass = styles.gridVariation1;
    }
    const variableMap = featureFlag.variables;
    if (variableMap && variableMap.has('add_to_cart_text')) {
      addToCartText = variableMap.get('add_to_cart_text')?.value as string;
    }
  }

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
