// Core Types for Wine Supermarket Application

export interface Wine {
  id: string;
  name: string;
  producer: string;
  vintage: number;
  region: string;
  country: string;
  type: WineType;
  grapeVariety: string[];
  alcoholContent: number;
  price: number;
  originalPrice?: number; // For showing discounts
  description: string;
  tastingNotes: string[];
  pairingsSuggestions: string[];
  servingTemperature: string;
  image: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockQuantity: number;
  isFeature: boolean;
  isBestseller: boolean;
  isOnSale: boolean;
  bottleSize: string; // e.g., "750ml", "1.5L"
  awards?: string[];
  winemaker?: string;
  harvestYear?: number;
}

export type WineType = 'red' | 'white' | 'rosé' | 'sparkling' | 'dessert' | 'fortified';

export interface WineCategory {
  id: string;
  name: string;
  type: WineType;
  description: string;
  image: string;
  wineCount: number;
}

export interface CartItem {
  wine: Wine;
  quantity: number;
  addedAt: Date;
}

export interface Cart {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  discountCode?: string;
  discountAmount?: number;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  dateOfBirth?: Date;
  preferences: {
    favoriteTypes: WineType[];
    priceRange: {
      min: number;
      max: number;
    };
    regions: string[];
    newsletter: boolean;
  };
  addresses: Address[];
  paymentMethods: PaymentMethod[];
  wishlist: string[]; // Wine IDs
  createdAt: Date;
  lastLogin?: Date;
  isAdmin: boolean;
}

export interface Address {
  id: string;
  type: 'billing' | 'shipping';
  firstName: string;
  lastName: string;
  company?: string;
  street: string;
  apartment?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}

export interface PaymentMethod {
  id: string;
  type: 'credit' | 'debit' | 'paypal';
  last4Digits: string;
  expiryMonth: number;
  expiryYear: number;
  cardholderName: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  userId: string;
  orderNumber: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  discountAmount?: number;
  discountCode?: string;
  shippingAddress: Address;
  billingAddress: Address;
  paymentMethod: PaymentMethod;
  orderDate: Date;
  estimatedDelivery: Date;
  actualDelivery?: Date;
  trackingNumber?: string;
  notes?: string;
}

export interface OrderItem {
  wine: Wine;
  quantity: number;
  priceAtTime: number; // Price when order was placed
}

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';

export interface Review {
  id: string;
  wineId: string;
  userId: string;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  verified: boolean; // Verified purchase
  helpful: number; // Helpful votes
  createdAt: Date;
}

export interface WineFilter {
  types: WineType[];
  priceRange: {
    min: number;
    max: number;
  };
  regions: string[];
  countries: string[];
  vintages: number[];
  ratings: {
    min: number;
    max: number;
  };
  inStockOnly: boolean;
  onSaleOnly: boolean;
  searchQuery: string;
}

export interface SortOption {
  value: string;
  label: string;
  field: keyof Wine;
  direction: 'asc' | 'desc';
}

export interface AdminStats {
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  totalCustomers: number;
  lowStockProducts: number;
  pendingOrders: number;
  monthlyRevenue: number[];
  topSellingWines: Wine[];
  recentOrders: Order[];
}

export interface SearchResult {
  wines: Wine[];
  totalCount: number;
  facets: {
    types: { value: WineType; count: number }[];
    regions: { value: string; count: number }[];
    priceRanges: { min: number; max: number; count: number }[];
  };
}

// Context Types
export interface CartContextType {
  cart: Cart;
  addToCart: (wine: Wine, quantity?: number) => void;
  removeFromCart: (wineId: string) => void;
  updateQuantity: (wineId: string, quantity: number) => void;
  clearCart: () => void;
  applyDiscountCode: (code: string) => boolean;
}

export interface UserContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (userData: Partial<User>) => Promise<boolean>;
  updateUser: (updates: Partial<User>) => void;
  addToWishlist: (wineId: string) => void;
  removeFromWishlist: (wineId: string) => void;
}

export interface FilterContextType {
  filters: WineFilter;
  updateFilters: (newFilters: Partial<WineFilter>) => void;
  clearFilters: () => void;
  activeFilterCount: number;
}