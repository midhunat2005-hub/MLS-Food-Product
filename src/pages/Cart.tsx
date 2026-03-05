import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';

const Cart = () => {
  const { items, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    // Navigate to checkout page directly
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="section-padding">
          <div className="container-custom px-4 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingBag className="w-12 h-12 text-muted-foreground" />
              </div>
              <h1 className="font-display text-3xl font-bold text-foreground mb-4">Your Cart is Empty</h1>
              <p className="text-muted-foreground mb-8">
                Looks like you haven't added any products yet. Explore our range of natural health products.
              </p>
              <Link to="/shop">
                <Button className="btn-primary gap-2">
                  Start Shopping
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

  const subtotal = getCartTotal();
  const shipping = subtotal >= 500 ? 0 : 50;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Page Header */}
        <section className="bg-gradient-hero py-12 md:py-16">
          <div className="container-custom px-4">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground text-center">
              Shopping Cart
            </h1>
          </div>
        </section>

        {/* Cart Content */}
        <section className="section-padding">
          <div className="container-custom px-4">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {/* Header */}
                <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-border text-sm font-medium text-muted-foreground">
                  <div className="col-span-6">Product</div>
                  <div className="col-span-2 text-center">Price</div>
                  <div className="col-span-2 text-center">Quantity</div>
                  <div className="col-span-2 text-right">Total</div>
                </div>

                {/* Items */}
                {items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.selectedWeight.label}`}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 py-6 border-b border-border"
                  >
                    {/* Product Info */}
                    <div className="md:col-span-6 flex gap-4">
                      <Link to={`/product/${item.product.id}`} className="w-24 h-24 rounded-xl overflow-hidden bg-secondary flex-shrink-0">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div>
                        <Link to={`/product/${item.product.id}`} className="font-display text-lg font-semibold text-foreground hover:text-primary transition-colors">
                          {item.product.name}
                        </Link>
                        <p className="text-sm text-muted-foreground mt-1">
                          Weight: {item.selectedWeight.label}
                        </p>
                        <button
                          onClick={() => removeFromCart(item.product.id, item.selectedWeight.label)}
                          className="flex items-center gap-1 text-sm text-destructive mt-2 hover:underline"
                        >
                          <Trash2 className="w-4 h-4" />
                          Remove
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="md:col-span-2 flex md:justify-center items-center">
                      <span className="md:hidden text-muted-foreground mr-2">Price:</span>
                      <span className="font-medium text-foreground">₹{item.selectedWeight.price}</span>
                    </div>

                    {/* Quantity */}
                    <div className="md:col-span-2 flex md:justify-center items-center">
                      <div className="flex items-center border border-border rounded-full">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.selectedWeight.label, item.quantity - 1)}
                          className="w-10 h-10 flex items-center justify-center hover:bg-secondary rounded-l-full transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-10 text-center font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.selectedWeight.label, item.quantity + 1)}
                          className="w-10 h-10 flex items-center justify-center hover:bg-secondary rounded-r-full transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Total */}
                    <div className="md:col-span-2 flex md:justify-end items-center">
                      <span className="md:hidden text-muted-foreground mr-2">Total:</span>
                      <span className="font-semibold text-foreground">
                        ₹{item.selectedWeight.price * item.quantity}
                      </span>
                    </div>
                  </div>
                ))}

                {/* Clear Cart */}
                <div className="pt-4">
                  <Button variant="ghost" onClick={clearCart} className="text-muted-foreground hover:text-destructive gap-2">
                    <Trash2 className="w-4 h-4" />
                    Clear Cart
                  </Button>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-card rounded-2xl p-6 sticky top-24">
                  <h2 className="font-display text-xl font-semibold text-foreground mb-6">Order Summary</h2>

                  <div className="space-y-4 pb-6 border-b border-border">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Subtotal</span>
                      <span className="text-foreground font-medium">₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Shipping</span>
                      <span className="text-foreground font-medium">
                        {shipping === 0 ? 'Free' : `₹${shipping}`}
                      </span>
                    </div>
                    {shipping === 0 && (
                      <p className="text-xs text-primary">🎉 You've unlocked free shipping!</p>
                    )}
                    {shipping > 0 && (
                      <p className="text-xs text-muted-foreground">
                        Add ₹{500 - subtotal} more for free shipping
                      </p>
                    )}
                  </div>

                  <div className="flex justify-between py-6 text-lg">
                    <span className="font-semibold text-foreground">Total</span>
                    <span className="font-display font-bold text-foreground">₹{total}</span>
                  </div>

                  <Button onClick={handleCheckout} className="w-full btn-primary h-14 text-base gap-2">
                    Proceed to Checkout
                    <ArrowRight className="w-5 h-5" />
                  </Button>

                  <p className="text-xs text-center text-muted-foreground mt-4">
                    Secure checkout with 256-bit SSL encryption
                  </p>

                  <Link to="/shop" className="block mt-4">
                    <Button variant="ghost" className="w-full text-primary">
                      Continue Shopping
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Cart;
