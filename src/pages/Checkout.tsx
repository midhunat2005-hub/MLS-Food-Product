import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CreditCard, Truck, Shield, ArrowLeft, Check } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { indianStates, stateCityMap } from '@/data/indianLocations';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const Checkout = () => {
  const { items, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [isLoading, setIsLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    // Shipping
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    // Card details
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
    // UPI
    upiId: '',
  });

  const [pincodeError, setPincodeError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [nameError, setNameError] = useState('');

  // Redirect if cart is empty
  if (items.length === 0 && !orderPlaced) {
    navigate('/cart');
    return null;
  }

  const subtotal = getCartTotal();
  const shipping = subtotal >= 500 ? 0 : 50;
  const tax = Math.round(subtotal * 0.18); // 18% GST
  const total = subtotal + shipping + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value && /[^a-zA-Z\s.]/.test(value)) {
      setNameError('Only alphabets are allowed');
      return;
    }
    setFormData(prev => ({ ...prev, fullName: value }));
    if (value.length === 0) {
      setNameError('');
    } else if (value.trim().length < 2) {
      setNameError('Name must be at least 2 characters');
    } else {
      setNameError('');
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value && /[^0-9]/.test(value)) {
      setPhoneError('Only numbers are allowed');
      return;
    }
    if (value.length > 10) return;

    setFormData(prev => ({ ...prev, phone: value }));

    if (value.length === 0) {
      setPhoneError('');
    } else if (value.length < 10) {
      setPhoneError(`Phone number must be 10 digits (${value.length}/10)`);
    } else {
      setPhoneError('');
    }
  };

  const handlePincodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Only allow digits, max 6 characters
    if (value && /[^0-9]/.test(value)) {
      setPincodeError('Only numbers are allowed');
      return; // Block non-numeric input entirely
    }
    if (value.length > 6) return; // Block more than 6 digits

    setFormData(prev => ({ ...prev, pincode: value }));

    if (value.length === 0) {
      setPincodeError('');
    } else if (value.length < 6) {
      setPincodeError(`PIN code must be 6 digits (${value.length}/6)`);
    } else {
      setPincodeError('');
    }
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(' ') : value;
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    setFormData(prev => ({ ...prev, cardNumber: formatted }));
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    setFormData(prev => ({ ...prev, expiry: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Clear cart and show success
    clearCart();
    setOrderPlaced(true);
    setIsLoading(false);

    toast({
      title: "Order Placed Successfully!",
      description: "Thank you for your order. You will receive a confirmation email shortly.",
    });
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="section-padding">
          <div className="container-custom px-4">
            <div className="max-w-md mx-auto text-center">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-primary-foreground" />
              </div>
              <h1 className="font-display text-3xl font-bold text-foreground mb-4">
                Order Confirmed!
              </h1>
              <p className="text-muted-foreground mb-2">
                Thank you for your purchase!
              </p>
              <p className="text-muted-foreground mb-8">
                Your order has been placed successfully. We've sent a confirmation email to {formData.email || 'your email'}.
              </p>
              <div className="bg-card rounded-xl p-6 mb-8 text-left">
                <h3 className="font-semibold mb-4">Order Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Order Total</span>
                    <span className="font-medium">₹{total}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Payment Method</span>
                    <span className="font-medium capitalize">{paymentMethod === 'card' ? 'Credit/Debit Card' : paymentMethod === 'upi' ? 'UPI' : 'Cash on Delivery'}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/shop" className="flex-1">
                  <Button variant="outline" className="w-full">Continue Shopping</Button>
                </Link>
                <Link to="/" className="flex-1">
                  <Button className="w-full">Go to Home</Button>
                </Link>
              </div>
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
        <section className="bg-gradient-hero py-8 md:py-12">
          <div className="container-custom px-4">
            <Link to="/cart" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to Cart
            </Link>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Checkout
            </h1>
          </div>
        </section>

        {/* Checkout Content */}
        <section className="section-padding">
          <div className="container-custom px-4">
            <form onSubmit={handleSubmit}>
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Left Column - Forms */}
                <div className="lg:col-span-2 space-y-6">
                  
                  {/* Shipping Information */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Truck className="w-5 h-5" />
                        Shipping Information
                      </CardTitle>
                      <CardDescription>
                        Enter your delivery address
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="fullName">Full Name *</Label>
                          <Input
                            id="fullName"
                            name="fullName"
                            placeholder="e.g. Rahul Sharma"
                            value={formData.fullName}
                            onChange={handleNameChange}
                            required
                            className={nameError ? 'border-red-500 focus-visible:ring-red-500' : ''}
                          />
                          {nameError && (
                            <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                              <span className="inline-block w-4 h-4 rounded-full bg-red-100 text-red-500 text-xs flex items-center justify-center font-bold">!</span>
                              {nameError}
                            </p>
                          )}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="e.g. rahul@example.com"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="10-digit mobile number"
                          value={formData.phone}
                          onChange={handlePhoneChange}
                          inputMode="numeric"
                          maxLength={10}
                          required
                          className={phoneError ? 'border-red-500 focus-visible:ring-red-500' : ''}
                        />
                        {phoneError && (
                          <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                            <span className="inline-block w-4 h-4 rounded-full bg-red-100 text-red-500 text-xs flex items-center justify-center font-bold">!</span>
                            {phoneError}
                          </p>
                        )}
                        {formData.phone.length === 10 && !phoneError && (
                          <p className="text-sm text-green-600 mt-1 flex items-center gap-1">
                            <Check className="w-4 h-4" />
                            Valid phone number
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="address">Address *</Label>
                        <Input
                          id="address"
                          name="address"
                          placeholder="House no., Street, Locality"
                          value={formData.address}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="city">City *</Label>
                          <Select
                            value={formData.city}
                            onValueChange={(value) => setFormData(prev => ({ ...prev, city: value }))}
                            required
                          >
                            <SelectTrigger id="city" className="w-full">
                              <SelectValue placeholder={formData.state ? "Select city" : "Select state first"} />
                            </SelectTrigger>
                            <SelectContent className="max-h-60">
                              {formData.state && stateCityMap[formData.state]?.map((city) => (
                                <SelectItem key={city} value={city}>
                                  {city}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="state">State *</Label>
                          <Select
                            value={formData.state}
                            onValueChange={(value) => setFormData(prev => ({ ...prev, state: value, city: '' }))}
                            required
                          >
                            <SelectTrigger id="state" className="w-full">
                              <SelectValue placeholder="Select state" />
                            </SelectTrigger>
                            <SelectContent className="max-h-60">
                              {indianStates.map((state) => (
                                <SelectItem key={state} value={state}>
                                  {state}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="pincode">PIN Code *</Label>
                          <Input
                            id="pincode"
                            name="pincode"
                            placeholder="6-digit PIN"
                            value={formData.pincode}
                            onChange={handlePincodeChange}
                            inputMode="numeric"
                            pattern="[0-9]{6}"
                            maxLength={6}
                            required
                            className={pincodeError ? 'border-red-500 focus-visible:ring-red-500' : ''}
                          />
                          {pincodeError && (
                            <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                              <span className="inline-block w-4 h-4 rounded-full bg-red-100 text-red-500 text-xs flex items-center justify-center font-bold">!</span>
                              {pincodeError}
                            </p>
                          )}
                          {formData.pincode.length === 6 && !pincodeError && (
                            <p className="text-sm text-green-600 mt-1 flex items-center gap-1">
                              <Check className="w-4 h-4" />
                              Valid PIN code
                            </p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Payment Method */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CreditCard className="w-5 h-5" />
                        Payment Method
                      </CardTitle>
                      <CardDescription>
                        Select your preferred payment method
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                        <div className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-secondary/50 transition-colors">
                          <RadioGroupItem value="card" id="card" />
                          <Label htmlFor="card" className="flex-1 cursor-pointer">
                            <span className="font-medium">Credit / Debit Card</span>
                            <p className="text-sm text-muted-foreground">Pay securely with your card</p>
                          </Label>
                        </div>
                        <div className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-secondary/50 transition-colors">
                          <RadioGroupItem value="upi" id="upi" />
                          <Label htmlFor="upi" className="flex-1 cursor-pointer">
                            <span className="font-medium">UPI</span>
                            <p className="text-sm text-muted-foreground">Pay using Google Pay, PhonePe, Paytm, etc.</p>
                          </Label>
                        </div>
                        <div className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-secondary/50 transition-colors">
                          <RadioGroupItem value="cod" id="cod" />
                          <Label htmlFor="cod" className="flex-1 cursor-pointer">
                            <span className="font-medium">Cash on Delivery</span>
                            <p className="text-sm text-muted-foreground">Pay when you receive your order</p>
                          </Label>
                        </div>
                      </RadioGroup>

                      {/* Card Details */}
                      {paymentMethod === 'card' && (
                        <div className="space-y-4 pt-4 border-t">
                          <div className="space-y-2">
                            <Label htmlFor="cardNumber">Card Number *</Label>
                            <Input
                              id="cardNumber"
                              name="cardNumber"
                              placeholder="1234 5678 9012 3456"
                              value={formData.cardNumber}
                              onChange={handleCardNumberChange}
                              maxLength={19}
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="cardName">Name on Card *</Label>
                            <Input
                              id="cardName"
                              name="cardName"
                              placeholder="Enter name as on card"
                              value={formData.cardName}
                              onChange={handleInputChange}
                              required
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="expiry">Expiry Date *</Label>
                              <Input
                                id="expiry"
                                name="expiry"
                                placeholder="MM/YY"
                                value={formData.expiry}
                                onChange={handleExpiryChange}
                                maxLength={5}
                                required
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="cvv">CVV *</Label>
                              <Input
                                id="cvv"
                                name="cvv"
                                type="password"
                                placeholder="***"
                                value={formData.cvv}
                                onChange={handleInputChange}
                                maxLength={4}
                                required
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {/* UPI Details */}
                      {paymentMethod === 'upi' && (
                        <div className="space-y-4 pt-4 border-t">
                          <div className="space-y-2">
                            <Label htmlFor="upiId">UPI ID *</Label>
                            <Input
                              id="upiId"
                              name="upiId"
                              placeholder="yourname@upi"
                              value={formData.upiId}
                              onChange={handleInputChange}
                              required
                            />
                          </div>
                        </div>
                      )}

                      {/* COD Info */}
                      {paymentMethod === 'cod' && (
                        <div className="p-4 bg-secondary/50 rounded-lg">
                          <p className="text-sm text-muted-foreground">
                            💵 Pay ₹{total} when your order is delivered. Please keep exact change ready.
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Order Summary */}
                <div className="lg:col-span-1">
                  <Card className="sticky top-24">
                    <CardHeader>
                      <CardTitle>Order Summary</CardTitle>
                      <CardDescription>{items.length} item(s) in cart</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Items */}
                      <div className="space-y-3 max-h-60 overflow-y-auto">
                        {items.map((item) => (
                          <div key={`${item.product.id}-${item.selectedWeight.label}`} className="flex gap-3">
                            <div className="w-16 h-16 rounded-lg overflow-hidden bg-secondary flex-shrink-0">
                              <img
                                src={item.product.image}
                                alt={item.product.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm truncate">{item.product.name}</p>
                              <p className="text-xs text-muted-foreground">{item.selectedWeight.label} × {item.quantity}</p>
                              <p className="text-sm font-semibold">₹{item.selectedWeight.price * item.quantity}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <Separator />

                      {/* Totals */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Subtotal</span>
                          <span>₹{subtotal}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Shipping</span>
                          <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Tax (GST 18%)</span>
                          <span>₹{tax}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between font-semibold text-lg pt-2">
                          <span>Total</span>
                          <span>₹{total}</span>
                        </div>
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full h-12 text-base gap-2"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          'Processing...'
                        ) : (
                          <>
                            <Shield className="w-4 h-4" />
                            Pay ₹{total}
                          </>
                        )}
                      </Button>

                      <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                        <Shield className="w-3 h-3" />
                        Secure checkout with 256-bit SSL encryption
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Checkout;
