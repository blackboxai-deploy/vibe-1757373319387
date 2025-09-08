'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { User, UserContextType } from '@/types';

// Mock user data (in a real app, this would come from a database)
const mockUsers: User[] = [
  {
    id: 'user-1',
    email: 'demo@winesupermarket.com',
    firstName: 'Demo',
    lastName: 'User',
    phone: '(555) 123-4567',
    preferences: {
      favoriteTypes: ['red', 'white'],
      priceRange: { min: 20, max: 200 },
      regions: ['Napa Valley', 'Burgundy', 'Tuscany'],
      newsletter: true
    },
    addresses: [
      {
        id: 'addr-1',
        type: 'billing',
        firstName: 'Demo',
        lastName: 'User',
        street: '123 Wine Street',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94102',
        country: 'United States',
        isDefault: true
      }
    ],
    paymentMethods: [
      {
        id: 'pm-1',
        type: 'credit',
        last4Digits: '4242',
        expiryMonth: 12,
        expiryYear: 2025,
        cardholderName: 'Demo User',
        isDefault: true
      }
    ],
    wishlist: ['opus-one-2019', 'dom-perignon-2013'],
    createdAt: new Date('2023-01-15'),
    lastLogin: new Date(),
    isAdmin: false
  },
  {
    id: 'admin-1',
    email: 'admin@winesupermarket.com',
    firstName: 'Admin',
    lastName: 'User',
    preferences: {
      favoriteTypes: ['red', 'white', 'sparkling'],
      priceRange: { min: 0, max: 1000 },
      regions: [],
      newsletter: false
    },
    addresses: [],
    paymentMethods: [],
    wishlist: [],
    createdAt: new Date('2022-01-01'),
    lastLogin: new Date(),
    isAdmin: true
  }
];

// User reducer actions
type UserAction =
  | { type: 'LOGIN'; payload: User }
  | { type: 'LOGOUT' }
  | { type: 'UPDATE_USER'; payload: Partial<User> }
  | { type: 'ADD_TO_WISHLIST'; payload: string }
  | { type: 'REMOVE_FROM_WISHLIST'; payload: string };

// User reducer
const userReducer = (state: { user: User | null }, action: UserAction): { user: User | null } => {
  switch (action.type) {
    case 'LOGIN':
      return { user: action.payload };
    
    case 'LOGOUT':
      return { user: null };
    
    case 'UPDATE_USER':
      if (!state.user) return state;
      return {
        user: { ...state.user, ...action.payload }
      };
    
    case 'ADD_TO_WISHLIST':
      if (!state.user) return state;
      if (state.user.wishlist.includes(action.payload)) return state;
      return {
        user: {
          ...state.user,
          wishlist: [...state.user.wishlist, action.payload]
        }
      };
    
    case 'REMOVE_FROM_WISHLIST':
      if (!state.user) return state;
      return {
        user: {
          ...state.user,
          wishlist: state.user.wishlist.filter(id => id !== action.payload)
        }
      };
    
    default:
      return state;
  }
};

// Create context
const UserContext = createContext<UserContextType | undefined>(undefined);

// User provider component
export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(userReducer, { user: null });

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('wine-user');
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        // Convert date strings back to Date objects
        const userWithDates = {
          ...parsedUser,
          createdAt: new Date(parsedUser.createdAt),
          lastLogin: parsedUser.lastLogin ? new Date(parsedUser.lastLogin) : undefined
        };
        dispatch({ type: 'LOGIN', payload: userWithDates });
      } catch (error) {
        console.error('Failed to load user from localStorage:', error);
        localStorage.removeItem('wine-user');
      }
    }
  }, []);

  // Save user to localStorage whenever it changes
  useEffect(() => {
    if (state.user) {
      localStorage.setItem('wine-user', JSON.stringify(state.user));
    } else {
      localStorage.removeItem('wine-user');
    }
  }, [state.user]);

  // Mock login function
  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock authentication - in real app, this would verify with backend
    const user = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (user && (password === 'demo123' || password === 'admin123')) {
      const updatedUser = {
        ...user,
        lastLogin: new Date()
      };
      dispatch({ type: 'LOGIN', payload: updatedUser });
      return true;
    }
    
    return false;
  };

  // Logout function
  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  // Mock register function
  const register = async (userData: Partial<User>): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if user already exists
    const existingUser = mockUsers.find(u => 
      u.email.toLowerCase() === userData.email?.toLowerCase()
    );
    
    if (existingUser) {
      return false; // User already exists
    }
    
    // Create new user
    const newUser: User = {
      id: `user-${Date.now()}`,
      email: userData.email || '',
      firstName: userData.firstName || '',
      lastName: userData.lastName || '',
      phone: userData.phone,
      preferences: {
        favoriteTypes: [],
        priceRange: { min: 0, max: 500 },
        regions: [],
        newsletter: false
      },
      addresses: [],
      paymentMethods: [],
      wishlist: [],
      createdAt: new Date(),
      isAdmin: false
    };
    
    // Add to mock users array
    mockUsers.push(newUser);
    
    // Log in the new user
    dispatch({ type: 'LOGIN', payload: newUser });
    
    return true;
  };

  // Update user function
  const updateUser = (updates: Partial<User>) => {
    dispatch({ type: 'UPDATE_USER', payload: updates });
  };

  // Add to wishlist
  const addToWishlist = (wineId: string) => {
    if (!state.user) {
      throw new Error('Must be logged in to add to wishlist');
    }
    dispatch({ type: 'ADD_TO_WISHLIST', payload: wineId });
  };

  // Remove from wishlist
  const removeFromWishlist = (wineId: string) => {
    if (!state.user) {
      throw new Error('Must be logged in to remove from wishlist');
    }
    dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: wineId });
  };

  const contextValue: UserContextType = {
    user: state.user,
    isAuthenticated: !!state.user,
    login,
    logout,
    register,
    updateUser,
    addToWishlist,
    removeFromWishlist
  };

  return (
    <UserContext.Provider value={contextValue}>
      {children}
    </UserContext.Provider>
  );
};

// Hook to use user context
export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

// Custom hook to check if user is admin
export const useIsAdmin = (): boolean => {
  const { user } = useUser();
  return user?.isAdmin || false;
};

// Custom hook to check if item is in wishlist
export const useIsInWishlist = (wineId: string): boolean => {
  const { user } = useUser();
  return user?.wishlist.includes(wineId) || false;
};

// Demo login credentials for easy testing
export const DEMO_CREDENTIALS = {
  user: {
    email: 'demo@winesupermarket.com',
    password: 'demo123'
  },
  admin: {
    email: 'admin@winesupermarket.com',
    password: 'admin123'
  }
};