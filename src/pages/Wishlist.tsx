import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const Wishlist = () => {
  const { items, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (product: typeof items[0]) => {
    addToCart(product, product.weights[0]);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const handleRemove = (productId: string, productName: string) => {
    removeFromWishlist(productId);
    toast({
      title: "Removed from wishlist",
      description: `${productName} has been removed from your wishlist.`,
    });
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="section-padding">
          <div className="container-custom px-4 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-12 h-12 text-muted-foreground" />
              </div>
              <h1 className="font-display text-3xl font-bold text-foreground mb-4">Your Wishlist is Empty</h1>
              <p className="text-muted-foreground mb-8">
                Save your favorite products to your wishlist and come back to them anytime.
              </p>
              <Link to="/shop">
                <Button className="btn-primary gap-2">
                  Explore Products
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Page Header */}
        <section className="bg-gradient-hero py-12 md:py-16">
          <div className="container-custom px-4">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground text-center">
              My Wishlist
            </h1>
            <p className="text-muted-foreground text-center mt-2">
              {items.length} item{items.length !== 1 ? 's' : ''} saved
            </p>
          </div>
        </section>

        {/* Wishlist Content */}
        <section className="section-padding">
          <div className="container-custom px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {items.map((product) => (
                <div key={product.id} className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-elegant transition-shadow">
                  {/* Image */}
                  <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-secondary">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                    {product.badge && (
                      <span className="absolute top-4 left-4 px-3 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full">
                        {product.badge}
                      </span>
                    )}
                  </Link>

                  {/* Content */}
                  <div className="p-5">
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      {product.category}
                    </span>
                    <Link to={`/product/${product.id}`}>
                      <h3 className="font-display text-lg font-semibold text-foreground mt-1 mb-2 hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                    
                    {/* Price */}
                    <div className="flex items-center gap-2 mb-4">
                      <span className="font-semibold text-lg text-foreground">
                        ₹{product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          ₹{product.originalPrice}
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button 
                        onClick={() => handleAddToCart(product)}
                        className="flex-1 gap-2"
                        size="sm"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        Add to Cart
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleRemove(product.id, product.name)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Clear Wishlist */}
            <div className="mt-8 text-center">
              <Button 
                variant="ghost" 
                onClick={() => {
                  clearWishlist();
                  toast({
                    title: "Wishlist cleared",
                    description: "All items have been removed from your wishlist.",
                  });
                }}
                className="text-muted-foreground hover:text-destructive gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Clear Wishlist
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Wishlist;
