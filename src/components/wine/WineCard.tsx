'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Wine } from '@/types';
import { useCart } from '@/contexts/CartContext';
import { useUser } from '@/contexts/UserContext';
import { Badge } from '@/components/ui/badge';

// Toast function (simplified version without sonner dependency)
const toast = {
  success: (message: string) => {
    // Simple alert for now - in a real app would use proper toast library
    console.log('SUCCESS:', message);
  },
  error: (message: string) => {
    console.log('ERROR:', message);
    alert(message);
  }
};

// Text-based icons
const HeartIcon = ({ filled = false }: { filled?: boolean }) => (
  <span className="w-5 h-5 flex items-center justify-center text-lg">
    {filled ? '❤️' : '🤍'}
  </span>
);

const StarIcon = () => <span className="text-amber-400">⭐</span>;
const CartIcon = () => <span className="w-4 h-4 flex items-center justify-center">🛒</span>;

interface WineCardProps {
  wine: Wine;
  showSaleBadge?: boolean;
}

export const WineCard: React.FC<WineCardProps> = ({ wine, showSaleBadge = false }) => {
  const [isImageLoading, setIsImageLoading] = useState(true);
  const { addToCart } = useCart();
  const { user, addToWishlist, removeFromWishlist } = useUser();

  const isInWishlist = user?.wishlist.includes(wine.id) || false;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      addToCart(wine, 1);
      toast.success(`Added ${wine.name} to cart!`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to add to cart');
    }
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please sign in to add items to wishlist');
      return;
    }

    try {
      if (isInWishlist) {
        removeFromWishlist(wine.id);
        toast.success('Removed from wishlist');
      } else {
        addToWishlist(wine.id);
        toast.success('Added to wishlist');
      }
    } catch (error) {
      toast.error('Failed to update wishlist');
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const discountPercentage = wine.originalPrice 
    ? Math.round(((wine.originalPrice - wine.price) / wine.originalPrice) * 100)
    : 0;

  return (
    <div className="group relative bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
      <Link href={`/wines/${wine.id}`}>
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden bg-stone-100">
          {isImageLoading && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="wine-spinner" />
            </div>
          )}
          <img
            src={wine.image}
            alt={`${wine.name} - ${wine.producer} ${wine.vintage} bottle`}
            className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${
              isImageLoading ? 'opacity-0' : 'opacity-100'
            }`}
            onLoad={() => setIsImageLoading(false)}
            onError={() => setIsImageLoading(false)}
          />

          {/* Overlay badges */}
          <div className="absolute top-3 left-3 flex flex-col space-y-1">
            {wine.isFeature && (
              <Badge className="bg-wine-accent text-wine-dark text-xs font-medium">
                Featured
              </Badge>
            )}
            {wine.isBestseller && (
              <Badge className="bg-amber-500 text-white text-xs font-medium">
                Bestseller
              </Badge>
            )}
            {(wine.isOnSale || showSaleBadge) && discountPercentage > 0 && (
              <Badge className="bg-red-500 text-white text-xs font-medium">
                -{discountPercentage}%
              </Badge>
            )}
            {!wine.inStock && (
              <Badge className="bg-stone-500 text-white text-xs font-medium">
                Out of Stock
              </Badge>
            )}
          </div>

          {/* Wishlist button */}
          <button
            onClick={handleWishlistToggle}
            className="absolute top-3 right-3 p-2 bg-white/80 hover:bg-white rounded-full shadow-md transition-all duration-200 opacity-0 group-hover:opacity-100"
          >
            <HeartIcon filled={isInWishlist} />
          </button>

          {/* Quick add to cart button */}
          {wine.inStock && (
            <button
              onClick={handleAddToCart}
              className="absolute bottom-3 right-3 p-2 bg-wine-primary hover:bg-wine-dark text-white rounded-full shadow-md transition-all duration-200 opacity-0 group-hover:opacity-100"
            >
              <CartIcon />
            </button>
          )}
        </div>

        {/* Wine Information */}
        <div className="p-4">
          {/* Wine Type & Region */}
          <div className="flex items-center justify-between mb-2">
            <Badge variant="outline" className="text-xs capitalize border-wine-primary text-wine-primary">
              {wine.type}
            </Badge>
            <span className="text-xs text-stone-500">{wine.region}</span>
          </div>

          {/* Wine Name & Producer */}
          <h3 className="font-semibold text-wine-dark line-clamp-1 mb-1">
            {wine.name}
          </h3>
          <p className="text-sm text-stone-600 mb-2">
            {wine.producer} • {wine.vintage}
          </p>

          {/* Rating */}
          <div className="flex items-center space-x-1 mb-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={`text-xs ${i < Math.floor(wine.rating) ? 'text-amber-400' : 'text-stone-300'}`}>
                  <StarIcon />
                </span>
              ))}
            </div>
            <span className="text-xs text-stone-500">
              {wine.rating} ({wine.reviewCount})
            </span>
          </div>

          {/* Tasting Notes Preview */}
          <div className="mb-3">
            <p className="text-xs text-stone-600">
              {wine.tastingNotes.slice(0, 3).join(', ')}
              {wine.tastingNotes.length > 3 && '...'}
            </p>
          </div>

          {/* Price & Actions */}
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <div className="flex items-center space-x-2">
                <span className="font-bold text-wine-dark">
                  {formatPrice(wine.price)}
                </span>
                {wine.originalPrice && wine.originalPrice > wine.price && (
                  <span className="text-xs text-stone-500 line-through">
                    {formatPrice(wine.originalPrice)}
                  </span>
                )}
              </div>
              <span className="text-xs text-stone-500">{wine.bottleSize}</span>
            </div>

            {/* Stock indicator */}
            <div className="text-right">
              {wine.inStock ? (
                wine.stockQuantity <= 5 ? (
                  <span className="text-xs text-amber-600">
                    Only {wine.stockQuantity} left
                  </span>
                ) : (
                  <span className="text-xs text-green-600">In Stock</span>
                )
              ) : (
                <span className="text-xs text-red-600">Out of Stock</span>
              )}
            </div>
          </div>

          {/* Awards indicator */}
          {wine.awards && wine.awards.length > 0 && (
            <div className="mt-2">
              <span className="text-xs text-wine-primary">🏆 Award Winner</span>
            </div>
          )}
        </div>
      </Link>
    </div>
  );
};