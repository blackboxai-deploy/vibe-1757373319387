'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from '@/contexts/CartContext';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';

// Text-based icons
const MinusIcon = () => <span className="w-4 h-4 flex items-center justify-center text-sm">−</span>;
const PlusIcon = () => <span className="w-4 h-4 flex items-center justify-center text-sm">+</span>;
const TrashIcon = () => <span className="w-4 h-4 flex items-center justify-center">🗑️</span>;

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose }) => {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();

  const handleQuantityChange = (wineId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(wineId);
    } else {
      updateQuantity(wineId, newQuantity);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="flex items-center justify-between">
            <span className="font-playfair text-wine-dark">Shopping Cart</span>
            <Badge variant="secondary" className="bg-wine-primary text-white">
              {cart.totalItems} {cart.totalItems === 1 ? 'item' : 'items'}
            </Badge>
          </SheetTitle>
          <SheetDescription>
            {cart.items.length === 0 
              ? "Your cart is empty. Discover our premium wine collection!"
              : "Review your selection and proceed to checkout."
            }
          </SheetDescription>
        </SheetHeader>

        {cart.items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <div className="text-6xl mb-4">🍷</div>
            <p className="text-stone-500 mb-6">Your cart is waiting for some great wines!</p>
            <Button asChild onClick={onClose} className="bg-wine-primary hover:bg-wine-dark">
              <Link href="/wines">Browse Wines</Link>
            </Button>
          </div>
        ) : (
          <div className="flex flex-col h-full">
            {/* Cart Items */}
            <ScrollArea className="flex-1 pr-4">
              <div className="space-y-4 py-4">
                {cart.items.map((item) => (
                  <div key={item.wine.id} className="bg-stone-50 rounded-lg p-4">
                    <div className="flex gap-4">
                      {/* Wine Image */}
                      <div className="flex-shrink-0">
                        <img
                          src={item.wine.image}
                          alt={item.wine.name}
                          className="w-16 h-20 object-cover rounded-md"
                        />
                      </div>

                      {/* Wine Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="font-medium text-wine-dark line-clamp-2">
                              {item.wine.name}
                            </h4>
                            <p className="text-sm text-stone-600">
                              {item.wine.producer} • {item.wine.vintage}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFromCart(item.wine.id)}
                            className="text-stone-400 hover:text-red-600 p-1"
                          >
                            <TrashIcon />
                          </Button>
                        </div>

                        {/* Price and Quantity Controls */}
                        <div className="flex justify-between items-center">
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleQuantityChange(item.wine.id, item.quantity - 1)}
                              className="w-8 h-8 p-0"
                              disabled={item.quantity <= 1}
                            >
                              <MinusIcon />
                            </Button>
                            <span className="w-8 text-center font-medium">
                              {item.quantity}
                            </span>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleQuantityChange(item.wine.id, item.quantity + 1)}
                              className="w-8 h-8 p-0"
                              disabled={item.quantity >= item.wine.stockQuantity}
                            >
                              <PlusIcon />
                            </Button>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-wine-dark">
                              {formatPrice(item.wine.price * item.quantity)}
                            </p>
                            {item.quantity > 1 && (
                              <p className="text-xs text-stone-500">
                                {formatPrice(item.wine.price)} each
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Stock warning */}
                        {item.quantity >= item.wine.stockQuantity && (
                          <p className="text-xs text-amber-600 mt-1">
                            Maximum stock reached
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Cart Summary */}
            <div className="border-t pt-4 space-y-4">
              {/* Totals */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-stone-600">Subtotal</span>
                  <span>{formatPrice(cart.subtotal)}</span>
                </div>
                
                {cart.discountAmount && cart.discountAmount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Discount ({cart.discountCode})</span>
                    <span>-{formatPrice(cart.discountAmount)}</span>
                  </div>
                )}
                
                <div className="flex justify-between text-sm">
                  <span className="text-stone-600">Tax</span>
                  <span>{formatPrice(cart.tax)}</span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-stone-600">Shipping</span>
                  <span>
                    {cart.shipping === 0 ? (
                      <span className="text-green-600">Free</span>
                    ) : (
                      formatPrice(cart.shipping)
                    )}
                  </span>
                </div>
                
                <Separator />
                
                <div className="flex justify-between font-semibold text-lg">
                  <span className="text-wine-dark">Total</span>
                  <span className="text-wine-dark">{formatPrice(cart.total)}</span>
                </div>
              </div>

              {/* Free shipping message */}
              {cart.subtotal < 100 && cart.subtotal > 0 && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                  <p className="text-sm text-amber-800">
                    Add <strong>{formatPrice(100 - cart.subtotal)}</strong> more for free shipping!
                  </p>
                  <div className="w-full bg-amber-200 rounded-full h-2 mt-2">
                    <div 
                      className="bg-amber-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min((cart.subtotal / 100) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-2">
                <Button 
                  asChild 
                  className="w-full bg-wine-primary hover:bg-wine-dark text-white font-medium"
                  onClick={onClose}
                >
                  <Link href="/checkout">
                    Proceed to Checkout
                  </Link>
                </Button>
                
                <div className="flex space-x-2">
                  <Button 
                    asChild 
                    variant="outline" 
                    className="flex-1"
                    onClick={onClose}
                  >
                    <Link href="/wines">Continue Shopping</Link>
                  </Button>
                  
                  <Button 
                    variant="ghost" 
                    onClick={clearCart}
                    className="text-stone-500 hover:text-red-600 px-3"
                  >
                    Clear Cart
                  </Button>
                </div>
              </div>

              {/* Trust indicators */}
              <div className="text-center text-xs text-stone-500 space-y-1">
                <p>🔒 Secure checkout • 📦 Fast shipping • 🔄 Easy returns</p>
              </div>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};