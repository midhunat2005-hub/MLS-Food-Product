import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Minus, Plus, ShoppingBag, Heart, Check, ChevronLeft, Truck, Shield, RefreshCw } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ProductCard from '@/components/ProductCard';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === id);
  const { addToCart } = useCart();

  const [selectedWeight, setSelectedWeight] = useState(product?.weights[1] || product?.weights[0]);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isAdded, setIsAdded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="section-padding">
          <div className="container-custom px-4 text-center">
            <h1 className="font-display text-3xl font-bold text-foreground mb-4">Product Not Found</h1>
            <Link to="/shop">
              <Button className="btn-primary">Back to Shop</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleAddToCart = () => {
    if (selectedWeight) {
      addToCart(product, selectedWeight, quantity);
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 2000);
    }
  };

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Breadcrumb */}
        <div className="bg-secondary/30 py-4">
          <div className="container-custom px-4">
            <div className="flex items-center gap-2 text-sm">
              <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">Home</Link>
              <span className="text-muted-foreground">/</span>
              <Link to="/shop" className="text-muted-foreground hover:text-foreground transition-colors">Shop</Link>
              <span className="text-muted-foreground">/</span>
              <span className="text-foreground font-medium">{product.name}</span>
            </div>
          </div>
        </div>

        {/* Product Section */}
        <section className="section-padding">
          <div className="container-custom px-4">
            <Link to="/shop" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-8 transition-colors">
              <ChevronLeft className="w-4 h-4" />
              Back to Shop
            </Link>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Images */}
              <div className="space-y-4">
                <div className="aspect-square bg-card rounded-3xl overflow-hidden">
                  <img
                    src={product.images[selectedImage]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex gap-4">
                  {product.images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
                        selectedImage === index ? 'border-primary' : 'border-transparent'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Details */}
              <div className="space-y-6">
                {/* Badge & Category */}
                <div className="flex items-center gap-3">
                  {product.badge && (
                    <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full">
                      {product.badge}
                    </span>
                  )}
                  <span className="text-sm text-muted-foreground uppercase tracking-wider">
                    {product.category}
                  </span>
                </div>

                {/* Name */}
                <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-accent text-accent' : 'text-muted'}`}
                      />
                    ))}
                  </div>
                  <span className="font-medium text-foreground">{product.rating}</span>
                  <span className="text-muted-foreground">({product.reviews} reviews)</span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-3xl font-bold text-foreground">
                    ₹{selectedWeight?.price || product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-xl text-muted-foreground line-through">
                      ₹{product.originalPrice}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed">
                  {product.description}
                </p>

                {/* Weight Selector */}
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Select Weight</h3>
                  <div className="flex flex-wrap gap-3">
                    {product.weights.map((weight) => (
                      <button
                        key={weight.label}
                        onClick={() => setSelectedWeight(weight)}
                        className={`px-6 py-3 rounded-full border-2 font-medium transition-all ${
                          selectedWeight?.label === weight.label
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border text-foreground hover:border-primary'
                        }`}
                      >
                        {weight.label} - ₹{weight.price}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity */}
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Quantity</h3>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-border rounded-full">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-12 h-12 flex items-center justify-center hover:bg-secondary rounded-l-full transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-12 text-center font-semibold">{quantity}</span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-12 h-12 flex items-center justify-center hover:bg-secondary rounded-r-full transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Add to Cart */}
                <div className="flex gap-4">
                  <Button
                    onClick={handleAddToCart}
                    className="flex-1 btn-primary h-14 text-base gap-2"
                    disabled={!product.inStock}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-5 h-5" />
                        Added to Cart!
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-5 h-5" />
                        Add to Cart
                      </>
                    )}
                  </Button>
                  <Button variant="outline" className="h-14 w-14 rounded-full border-2 border-border">
                    <Heart className="w-5 h-5" />
                  </Button>
                </div>

                {/* Trust Badges */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
                  <div className="text-center">
                    <Truck className="w-6 h-6 mx-auto text-primary mb-2" />
                    <p className="text-xs text-muted-foreground">Free Shipping</p>
                  </div>
                  <div className="text-center">
                    <Shield className="w-6 h-6 mx-auto text-primary mb-2" />
                    <p className="text-xs text-muted-foreground">Secure Payment</p>
                  </div>
                  <div className="text-center">
                    <RefreshCw className="w-6 h-6 mx-auto text-primary mb-2" />
                    <p className="text-xs text-muted-foreground">Easy Returns</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Info Tabs */}
            <div className="mt-16">
              <Tabs defaultValue="description" className="w-full">
                <TabsList className="w-full justify-start bg-secondary/50 rounded-full p-1 h-auto flex-wrap">
                  <TabsTrigger value="description" className="rounded-full px-6 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                    Description
                  </TabsTrigger>
                  <TabsTrigger value="ingredients" className="rounded-full px-6 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                    Ingredients
                  </TabsTrigger>
                  <TabsTrigger value="benefits" className="rounded-full px-6 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                    Health Benefits
                  </TabsTrigger>
                  <TabsTrigger value="usage" className="rounded-full px-6 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                    How to Use
                  </TabsTrigger>
                </TabsList>

                <div className="mt-8 bg-card rounded-2xl p-8">
                  <TabsContent value="description" className="mt-0">
                    <h3 className="font-display text-xl font-semibold text-foreground mb-4">Product Description</h3>
                    <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                  </TabsContent>

                  <TabsContent value="ingredients" className="mt-0">
                    <h3 className="font-display text-xl font-semibold text-foreground mb-4">Ingredients</h3>
                    <div className="flex flex-wrap gap-2">
                      {product.ingredients.map((ingredient) => (
                        <span key={ingredient} className="px-4 py-2 bg-secondary rounded-full text-sm text-foreground">
                          {ingredient}
                        </span>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="benefits" className="mt-0">
                    <h3 className="font-display text-xl font-semibold text-foreground mb-4">Health Benefits</h3>
                    <ul className="space-y-3">
                      {product.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </TabsContent>

                  <TabsContent value="usage" className="mt-0">
                    <div className="space-y-6">
                      <div>
                        <h3 className="font-display text-xl font-semibold text-foreground mb-4">How to Consume</h3>
                        <p className="text-muted-foreground leading-relaxed">{product.howToConsume}</p>
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-semibold text-foreground mb-4">Storage Instructions</h3>
                        <p className="text-muted-foreground leading-relaxed">{product.storage}</p>
                      </div>
                    </div>
                  </TabsContent>
                </div>
              </Tabs>
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
              <div className="mt-16">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8">
                  You May Also Like
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {relatedProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetail;
