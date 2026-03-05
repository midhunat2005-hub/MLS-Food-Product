import React, { createContext, useContext, useState, useCallback } from 'react';
import { Product } from '@/data/products';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedWeight: { label: string; value: number; price: number };
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, weight: { label: string; value: number; price: number }, quantity?: number) => void;
  removeFromCart: (productId: string, weightLabel: string) => void;
  updateQuantity: (productId: string, weightLabel: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = useCallback((product: Product, weight: { label: string; value: number; price: number }, quantity = 1) => {
    setItems(prev => {
      const existingIndex = prev.findIndex(
        item => item.product.id === product.id && item.selectedWeight.label === weight.label
      );

      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity
        };
        return updated;
      }

      return [...prev, { product, quantity, selectedWeight: weight }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string, weightLabel: string) => {
    setItems(prev => prev.filter(
      item => !(item.product.id === productId && item.selectedWeight.label === weightLabel)
    ));
  }, []);

  const updateQuantity = useCallback((productId: string, weightLabel: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, weightLabel);
      return;
    }

    setItems(prev => prev.map(item => {
      if (item.product.id === productId && item.selectedWeight.label === weightLabel) {
        return { ...item, quantity };
      }
      return item;
    }));
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const getCartTotal = useCallback(() => {
    return items.reduce((total, item) => total + item.selectedWeight.price * item.quantity, 0);
  }, [items]);

  const getCartCount = useCallback(() => {
    return items.reduce((count, item) => count + item.quantity, 0);
  }, [items]);

  return (
    <CartContext.Provider value={{
      items,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getCartTotal,
      getCartCount
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
