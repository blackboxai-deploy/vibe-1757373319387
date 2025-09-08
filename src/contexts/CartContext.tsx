'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { Cart, CartItem, Wine, CartContextType } from '@/types';

// Initial cart state
const initialCart: Cart = {
  items: [],
  totalItems: 0,
  subtotal: 0,
  tax: 0,
  shipping: 0,
  total: 0
};

// Cart reducer actions
type CartAction =
  | { type: 'ADD_ITEM'; payload: { wine: Wine; quantity: number } }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { wineId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'APPLY_DISCOUNT'; payload: { code: string; amount: number } }
  | { type: 'LOAD_CART'; payload: Cart };

// Cart reducer
const cartReducer = (state: Cart, action: CartAction): Cart => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { wine, quantity } = action.payload;
      const existingItem = state.items.find(item => item.wine.id === wine.id);
      
      let updatedItems: CartItem[];
      if (existingItem) {
        updatedItems = state.items.map(item =>
          item.wine.id === wine.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        const newItem: CartItem = {
          wine,
          quantity,
          addedAt: new Date()
        };
        updatedItems = [...state.items, newItem];
      }
      
      return calculateTotals({ ...state, items: updatedItems });
    }
    
    case 'REMOVE_ITEM': {
      const updatedItems = state.items.filter(item => item.wine.id !== action.payload);
      return calculateTotals({ ...state, items: updatedItems });
    }
    
    case 'UPDATE_QUANTITY': {
      const { wineId, quantity } = action.payload;
      if (quantity <= 0) {
        return cartReducer(state, { type: 'REMOVE_ITEM', payload: wineId });
      }
      
      const updatedItems = state.items.map(item =>
        item.wine.id === wineId ? { ...item, quantity } : item
      );
      return calculateTotals({ ...state, items: updatedItems });
    }
    
    case 'CLEAR_CART':
      return { ...initialCart };
    
    case 'APPLY_DISCOUNT': {
      const { code, amount } = action.payload;
      return calculateTotals({
        ...state,
        discountCode: code,
        discountAmount: amount
      });
    }
    
    case 'LOAD_CART':
      return action.payload;
    
    default:
      return state;
  }
};

// Calculate cart totals
const calculateTotals = (cart: Omit<Cart, 'totalItems' | 'subtotal' | 'tax' | 'total'>): Cart => {
  const subtotal = cart.items.reduce(
    (sum, item) => sum + (item.wine.price * item.quantity), 
    0
  );
  
  const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  
  // Calculate tax (8.5% - typical sales tax)
  const tax = subtotal * 0.085;
  
  // Calculate shipping (free over $100, otherwise $12.99)
  const shipping = subtotal >= 100 ? 0 : 12.99;
  
  // Apply discount if available
  const discountAmount = cart.discountAmount || 0;
  const total = subtotal + tax + shipping - discountAmount;
  
  return {
    ...cart,
    totalItems,
    subtotal,
    tax,
    shipping,
    total: Math.max(0, total) // Ensure total is not negative
  };
};

// Discount codes (in a real app, this would be server-side)
const DISCOUNT_CODES = {
  'WINE10': 0.10, // 10% off
  'WELCOME15': 0.15, // 15% off for new customers
  'SAVE20': 0.20, // 20% off
  'FREESHIP': 'freeship' // Free shipping
};

// Create context
const CartContext = createContext<CartContextType | undefined>(undefined);

// Cart provider component
export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, initialCart);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('wine-cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        // Convert date strings back to Date objects
        const cartWithDates = {
          ...parsedCart,
          items: parsedCart.items.map((item: any) => ({
            ...item,
            addedAt: new Date(item.addedAt)
          }))
        };
        dispatch({ type: 'LOAD_CART', payload: cartWithDates });
      } catch (error) {
        console.error('Failed to load cart from localStorage:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('wine-cart', JSON.stringify(cart));
  }, [cart]);

  // Add item to cart
  const addToCart = (wine: Wine, quantity: number = 1) => {
    if (!wine.inStock || wine.stockQuantity === 0) {
      throw new Error('Wine is out of stock');
    }
    
    // Check if adding this quantity would exceed stock
    const existingItem = cart.items.find(item => item.wine.id === wine.id);
    const currentQuantity = existingItem ? existingItem.quantity : 0;
    
    if (currentQuantity + quantity > wine.stockQuantity) {
      throw new Error(`Only ${wine.stockQuantity} bottles available in stock`);
    }
    
    dispatch({ type: 'ADD_ITEM', payload: { wine, quantity } });
  };

  // Remove item from cart
  const removeFromCart = (wineId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: wineId });
  };

  // Update item quantity
  const updateQuantity = (wineId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { wineId, quantity } });
  };

  // Clear entire cart
  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  // Apply discount code
  const applyDiscountCode = (code: string): boolean => {
    const upperCode = code.toUpperCase();
    const discount = DISCOUNT_CODES[upperCode as keyof typeof DISCOUNT_CODES];
    
    if (!discount) {
      return false;
    }
    
    if (discount === 'freeship') {
      // Free shipping discount
      dispatch({
        type: 'APPLY_DISCOUNT',
        payload: { code: upperCode, amount: cart.shipping }
      });
    } else if (typeof discount === 'number') {
      // Percentage discount
      const discountAmount = cart.subtotal * discount;
      dispatch({
        type: 'APPLY_DISCOUNT',
        payload: { code: upperCode, amount: discountAmount }
      });
    }
    
    return true;
  };

  const contextValue: CartContextType = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    applyDiscountCode
  };

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};

// Hook to use cart context
export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

// Custom hook to get cart item count for badge
export const useCartItemCount = (): number => {
  const { cart } = useCart();
  return cart.totalItems;
};

// Custom hook to check if item is in cart
export const useIsInCart = (wineId: string): boolean => {
  const { cart } = useCart();
  return cart.items.some(item => item.wine.id === wineId);
};

// Custom hook to get item quantity in cart
export const useCartItemQuantity = (wineId: string): number => {
  const { cart } = useCart();
  const item = cart.items.find(item => item.wine.id === wineId);
  return item ? item.quantity : 0;
};