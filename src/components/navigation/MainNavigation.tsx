'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart, useCartItemCount } from '@/contexts/CartContext';
import { useUser } from '@/contexts/UserContext';
// Using text-based icons instead of lucide-react to avoid dependency issues
const SearchIcon = () => <span className="w-4 h-4 flex items-center justify-center text-sm">🔍</span>;
const CartIcon = () => <span className="w-5 h-5 flex items-center justify-center">🛒</span>;
const UserIcon = () => <span className="w-4 h-4 flex items-center justify-center">👤</span>;
const MenuIcon = () => <span className="w-5 h-5 flex items-center justify-center">☰</span>;
const CloseIcon = () => <span className="w-5 h-5 flex items-center justify-center">✕</span>;
const LoginIcon = () => <span className="w-5 h-5 flex items-center justify-center">🔐</span>;
const LogoutIcon = () => <span className="w-4 h-4 flex items-center justify-center">🚪</span>;
const UserCircleIcon = () => <span className="w-5 h-5 flex items-center justify-center">👨‍💼</span>;
const HeartIcon = () => <span className="w-4 h-4 flex items-center justify-center">❤️</span>;
const SettingsIcon = () => <span className="w-4 h-4 flex items-center justify-center">⚙️</span>;
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { CartSidebar } from '@/components/cart/CartSidebar';

const navigationCategories = [
  { name: 'Red Wines', href: '/wines?type=red', count: '45+' },
  { name: 'White Wines', href: '/wines?type=white', count: '38+' },
  { name: 'Sparkling', href: '/wines?type=sparkling', count: '22+' },
  { name: 'Rosé', href: '/wines?type=rosé', count: '18+' },
  { name: 'Dessert', href: '/wines?type=dessert', count: '12+' },
  { name: 'Sale', href: '/wines?sale=true', count: 'Save 20%' }
];

export const MainNavigation: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  
  const { user, isAuthenticated, logout } = useUser();
  const cartItemCount = useCartItemCount();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/wines?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-stone-200 shadow-sm">
        {/* Top bar with promo */}
        <div className="bg-wine-gradient text-white text-center py-2 text-sm">
          <p>🍷 Free shipping on orders over $100 • Expert curation • Premium wines delivered</p>
        </div>

        {/* Main navigation */}
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-wine-gradient rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">🍷</span>
              </div>
              <div className="hidden md:block">
                <h1 className="font-playfair text-2xl font-bold text-wine-dark">Wine Supermarket</h1>
                <p className="text-xs text-stone-500">Premium wines worldwide</p>
              </div>
            </Link>

            {/* Desktop Categories */}
            <div className="hidden lg:flex items-center space-x-6">
              {navigationCategories.map((category) => (
                <Link
                  key={category.name}
                  href={category.href}
                  className="group relative flex flex-col items-center py-2 text-sm font-medium text-stone-600 hover:text-wine-dark transition-colors"
                >
                  <span>{category.name}</span>
                  <span className="text-xs text-wine-primary opacity-75">{category.count}</span>
                  <div className="absolute -bottom-2 left-0 right-0 h-0.5 bg-wine-primary transform scale-x-0 group-hover:scale-x-100 transition-transform" />
                </Link>
              ))}
            </div>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 max-w-sm mx-6">
              <div className="relative w-full">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400">
                  <SearchIcon />
                </div>
                <Input
                  type="text"
                  placeholder="Search wines, regions, producers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full border-stone-300 focus:border-wine-primary focus:ring-wine-primary"
                />
              </div>
            </form>

            {/* Right side actions */}
            <div className="flex items-center space-x-2">
              {/* Mobile search button */}
              <Button 
                variant="ghost" 
                size="sm" 
                className="md:hidden"
                onClick={() => {
                  const query = prompt('Search wines...');
                  if (query) router.push(`/wines?search=${encodeURIComponent(query)}`);
                }}
              >
                <SearchIcon />
              </Button>

              {/* Cart */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsCartOpen(true)}
                className="relative"
              >
                <CartIcon />
                {cartItemCount > 0 && (
                  <Badge 
                    variant="destructive" 
                    className="absolute -top-1 -right-1 w-5 h-5 text-xs p-0 flex items-center justify-center bg-wine-primary hover:bg-wine-dark"
                  >
                    {cartItemCount > 99 ? '99+' : cartItemCount}
                  </Badge>
                )}
              </Button>

              {/* User menu */}
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="flex items-center space-x-1">
                      <UserCircleIcon />
                      <span className="hidden md:inline">{user?.firstName}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <div className="px-2 py-2">
                      <p className="text-sm font-medium">{user?.firstName} {user?.lastName}</p>
                      <p className="text-xs text-stone-500">{user?.email}</p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/account" className="flex items-center">
                        <div className="mr-2"><UserIcon /></div>
                        My Account
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/account/orders" className="flex items-center">
                        <div className="mr-2"><CartIcon /></div>
                        Order History
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/account/wishlist" className="flex items-center">
                        <div className="mr-2"><HeartIcon /></div>
                        Wishlist ({user?.wishlist.length || 0})
                      </Link>
                    </DropdownMenuItem>
                    {user?.isAdmin && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                          <Link href="/admin" className="flex items-center text-wine-primary">
                            <div className="mr-2"><SettingsIcon /></div>
                            Admin Dashboard
                          </Link>
                        </DropdownMenuItem>
                      </>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="flex items-center text-red-600">
                      <div className="mr-2"><LogoutIcon /></div>
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/auth/login" className="flex items-center space-x-1">
                    <LoginIcon />
                    <span className="hidden md:inline">Sign In</span>
                  </Link>
                </Button>
              )}

              {/* Mobile menu button */}
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden"
                onClick={() => setIsMenuOpen(true)}
              >
                <MenuIcon />
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile menu overlay */}
        {isMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="fixed inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)} />
            <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-xl">
              <div className="flex items-center justify-between p-4 border-b">
                <h2 className="font-playfair text-xl font-bold text-wine-dark">Menu</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <CloseIcon />
                </Button>
              </div>
              
              <div className="p-4">
                {/* Mobile search */}
                <form onSubmit={handleSearch} className="mb-6">
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400">
                      <SearchIcon />
                    </div>
                    <Input
                      type="text"
                      placeholder="Search wines..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </form>

                {/* Mobile categories */}
                <div className="space-y-1">
                  {navigationCategories.map((category) => (
                    <Link
                      key={category.name}
                      href={category.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-stone-100 transition-colors"
                    >
                      <span className="font-medium text-stone-700">{category.name}</span>
                      <span className="text-sm text-wine-primary">{category.count}</span>
                    </Link>
                  ))}
                </div>

                {/* Mobile auth section */}
                <div className="mt-8 pt-6 border-t">
                  {isAuthenticated ? (
                    <div className="space-y-1">
                      <Link
                        href="/account"
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center p-3 rounded-lg hover:bg-stone-100 transition-colors"
                      >
                        <div className="mr-3"><UserIcon /></div>
                        My Account
                      </Link>
                      <Link
                        href="/account/wishlist"
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center p-3 rounded-lg hover:bg-stone-100 transition-colors"
                      >
                        <div className="mr-3"><HeartIcon /></div>
                        Wishlist
                      </Link>
                      <button
                        onClick={() => {
                          handleLogout();
                          setIsMenuOpen(false);
                        }}
                        className="flex items-center p-3 w-full text-left rounded-lg hover:bg-stone-100 transition-colors text-red-600"
                      >
                        <div className="mr-3"><LogoutIcon /></div>
                        Sign Out
                      </button>
                    </div>
                  ) : (
                    <Link
                      href="/auth/login"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center p-3 rounded-lg hover:bg-stone-100 transition-colors"
                    >
                      <div className="mr-3"><LoginIcon /></div>
                      Sign In
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Cart Sidebar */}
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};