import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ShoppingBag, Heart, TrendingUp } from 'lucide-react';
import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { toast } = useToast();
  const inWishlist = isInWishlist(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.weights[0]);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWishlist) {
      removeFromWishlist(product.id);
      toast({
        title: "Removed from wishlist",
        description: `${product.name} has been removed from your wishlist.`,
      });
    } else {
      addToWishlist(product);
      toast({
        title: "Added to wishlist",
        description: `${product.name} has been added to your wishlist.`,
      });
    }
  };

  return (
    <Link to={`/product/${product.id}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        whileHover="hover"
        transition={{ duration: 0.4, delay: index * 0.05 }}
        className="group h-full"
      >
        <div className="card-product glass-card h-full flex flex-col relative overflow-hidden group">
          {/* Image Container */}
          <motion.div
            className="relative aspect-square overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {/* Product Image */}
            <motion.img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.4 }}
            />

            {/* Badge */}
            {product.badge && (
              <motion.span
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-accent to-primary text-accent-foreground text-xs font-semibold rounded-full shadow-lg"
              >
                {product.badge}
              </motion.span>
            )}

            {/* Trending Badge (optional) */}
            {product.badge === 'New' && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="absolute top-14 left-4 px-3 py-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-semibold rounded-full shadow-lg flex items-center gap-1"
              >
                <TrendingUp className="w-3 h-3" />
                New
              </motion.div>
            )}

            {/* Wishlist Button */}
            <motion.button
              onClick={handleWishlist}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md border transition-all duration-300 shadow-lg ${
                inWishlist
                  ? 'bg-red-500/90 text-white border-red-400/50'
                  : 'bg-white/20 text-white border-white/30 hover:bg-white/30'
              }`}
            >
              <Heart
                className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`}
              />
            </motion.button>

            {/* Quick Add Button */}
            <motion.button
              onClick={handleQuickAdd}
              whileHover={{ scale: 1.05, opacity: 1 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 0 }}
              className="absolute bottom-4 right-4 p-3 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-10 opacity-0 group-hover:opacity-100 group-hover:translate-y-0"
            >
              <ShoppingBag className="w-5 h-5" />
            </motion.button>

            {/* Shine Effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
            />
          </motion.div>

          {/* Content */}
          <motion.div
            className="p-4 flex-1 flex flex-col gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {/* Category */}
            <motion.span
              className="text-xs font-bold text-primary uppercase tracking-widest"
              whileHover={{ x: 2 }}
            >
              {product.category}
            </motion.span>

            {/* Name */}
            <motion.h3
              className="font-display text-base md:text-lg font-semibold text-foreground leading-tight line-clamp-2 group-hover:text-primary transition-colors"
              whileHover={{ x: 4 }}
            >
              {product.name}
            </motion.h3>

            {/* Rating */}
            <motion.div
              className="flex items-center gap-1.5"
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Star
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  </motion.div>
                ))}
              </div>
              <span className="text-xs text-muted-foreground font-medium">
                {product.rating} ({product.reviews})
              </span>
            </motion.div>

            {/* Description */}
            <motion.p
              className="text-sm text-muted-foreground line-clamp-2 flex-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              {product.description}
            </motion.p>

            {/* Price Section */}
            <motion.div
              className="space-y-2 pt-2 border-t border-border/50"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <div className="flex items-baseline gap-2">
                <motion.span
                  className="font-display text-xl md:text-2xl font-bold text-primary"
                  whileHover={{ scale: 1.1 }}
                >
                  ₹{product.price}
                </motion.span>
                {product.originalPrice && (
                  <motion.span
                    className="text-xs md:text-sm text-muted-foreground line-through"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    ₹{product.originalPrice}
                  </motion.span>
                )}
                {product.originalPrice && (
                  <motion.span
                    className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    {Math.round(
                      ((product.originalPrice - product.price) / product.originalPrice) * 100
                    )}% OFF
                  </motion.span>
                )}
              </div>

              {/* Weight Info */}
              {product.weights && product.weights.length > 0 && (
                <motion.p
                  className="text-xs text-muted-foreground"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  Available in {product.weights.length} weight{product.weights.length > 1 ? 's' : ''}
                </motion.p>
              )}
            </motion.div>
          </motion.div>

          {/* Hover Background Effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </motion.div>
    </Link>
  );
};

export default ProductCard;
