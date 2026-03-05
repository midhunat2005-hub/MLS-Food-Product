import { useState, useEffect } from 'react';
import { TrendingUp } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

const BestMovingProducts = () => {
  const [bestMovingProducts, setBestMovingProducts] = useState<any[]>([]);

  useEffect(() => {
    // Load best moving products from localStorage (admin-managed)
    try {
      const savedBestMoving = localStorage.getItem("bestMovingProducts");
      if (savedBestMoving) {
        const productIds = JSON.parse(savedBestMoving);
        const selectedProducts = products.filter(p => productIds.includes(p.id));
        setBestMovingProducts(selectedProducts);
      } else {
        // Default: show first 4 products if not set by admin
        setBestMovingProducts(products.slice(0, 4));
      }
    } catch (error) {
      console.error('Failed to load best moving products:', error);
      setBestMovingProducts(products.slice(0, 4));
    }
  }, []);

  if (bestMovingProducts.length === 0) {
    return null;
  }

  return (
    <section className="section-padding bg-gradient-to-b from-secondary/20 to-background">
      <div className="container-custom px-4">
        <div className="flex items-center justify-center gap-3 mb-4">
          <TrendingUp className="w-8 h-8 text-primary" />
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Best Moving Products
          </h2>
        </div>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Our most popular products that customers love and trust
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {bestMovingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestMovingProducts;
