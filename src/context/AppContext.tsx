/**
 * Global State Management Context
 * 
 * This context provides global state management for the entire application including:
 * - Product data and loading states
 * - Shopping cart functionality
 * - Wishlist management
 * - Filter and search states
 * - Theme management (light/dark mode)
 * - View mode preferences (grid/list)
 * 
 * Uses useReducer for complex state logic and localStorage for persistence
 */

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { AppState, Product, CartItem, FilterState } from '../types';

/**
 * Action types for the global state reducer
 * Defines all possible state mutations
 */
export type AppAction =
  | { type: 'SET_PRODUCTS'; payload: Product[] }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'ADD_TO_CART'; payload: Product }
  | { type: 'REMOVE_FROM_CART'; payload: number }
  | { type: 'UPDATE_CART_QUANTITY'; payload: { productId: number; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'ADD_TO_WISHLIST'; payload: Product }
  | { type: 'REMOVE_FROM_WISHLIST'; payload: number }
  | { type: 'UPDATE_FILTERS'; payload: Partial<FilterState> }
  | { type: 'SET_VIEW_MODE'; payload: 'grid' | 'list' }
  | { type: 'SET_THEME'; payload: 'light' | 'dark' }
  | { type: 'LOAD_CART_FROM_STORAGE'; payload: CartItem[] }
  | { type: 'LOAD_WISHLIST_FROM_STORAGE'; payload: Product[] };

/**
 * Initial application state
 * Defines the default values for all global state properties
 */
const initialState: AppState = {
  products: [],
  cart: [],
  wishlist: [],
  filters: {
    category: '',
    priceRange: [0, 1000],
    rating: 0,
    searchQuery: '',
  },
  loading: false,
  error: null,
  viewMode: 'grid',
  theme: 'light',
};

/**
 * State reducer function
 * Handles all state mutations based on action types
 * Ensures predictable state updates and immutability
 */
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload };
    
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    
    case 'ADD_TO_CART': {
      // Check if product already exists in cart
      const existingItem = state.cart.find(item => item.product.id === action.payload.id);
      if (existingItem) {
        // Increment quantity if product exists
        return {
          ...state,
          cart: state.cart.map(item =>
            item.product.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      // Add new product to cart with quantity 1
      return {
        ...state,
        cart: [...state.cart, { product: action.payload, quantity: 1 }],
      };
    }
    
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.product.id !== action.payload),
      };
    
    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.product.id === action.payload.productId
            ? { ...item, quantity: Math.max(0, action.payload.quantity) }
            : item
        ).filter(item => item.quantity > 0),
      };
    
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    
    case 'ADD_TO_WISHLIST': {
      // Check if product is already in wishlist
      const isInWishlist = state.wishlist.find(item => item.id === action.payload.id);
      if (isInWishlist) {
        return state; // Already in wishlist, no change needed
      }
      // Add product to wishlist
      return {
        ...state,
        wishlist: [...state.wishlist, action.payload],
      };
    }
    
    case 'REMOVE_FROM_WISHLIST':
      return {
        ...state,
        wishlist: state.wishlist.filter(item => item.id !== action.payload),
      };
    
    case 'UPDATE_FILTERS':
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
      };
    
    case 'SET_VIEW_MODE':
      return { ...state, viewMode: action.payload };
    
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    
    case 'LOAD_CART_FROM_STORAGE':
      return { ...state, cart: action.payload };
    
    case 'LOAD_WISHLIST_FROM_STORAGE':
      return { ...state, wishlist: action.payload };
    
    default:
      return state;
  }
}

/**
 * React Context for global state
 * Provides state and dispatch function to all child components
 */
const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

/**
 * App Provider Component
 * Wraps the entire application and provides global state management
 * Handles localStorage persistence for cart, wishlist, and theme
 */
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  /**
   * Load persisted data from localStorage on component mount
   * Restores cart, wishlist, and theme preferences
   */
  useEffect(() => {
    const savedCart = localStorage.getItem('ecommerce-cart');
    const savedWishlist = localStorage.getItem('ecommerce-wishlist');
    const savedTheme = localStorage.getItem('ecommerce-theme');
    
    if (savedCart) {
      try {
        const cartItems = JSON.parse(savedCart);
        dispatch({ type: 'LOAD_CART_FROM_STORAGE', payload: cartItems });
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }
    
    if (savedWishlist) {
      try {
        const wishlistItems = JSON.parse(savedWishlist);
        dispatch({ type: 'LOAD_WISHLIST_FROM_STORAGE', payload: wishlistItems });
      } catch (error) {
        console.error('Error loading wishlist from localStorage:', error);
      }
    }
    
    if (savedTheme) {
      dispatch({ type: 'SET_THEME', payload: savedTheme as 'light' | 'dark' });
    }
  }, []);

  /**
   * Persist cart data to localStorage whenever cart changes
   */
  useEffect(() => {
    localStorage.setItem('ecommerce-cart', JSON.stringify(state.cart));
  }, [state.cart]);

  /**
   * Persist wishlist data to localStorage whenever wishlist changes
   */
  useEffect(() => {
    localStorage.setItem('ecommerce-wishlist', JSON.stringify(state.wishlist));
  }, [state.wishlist]);

  /**
   * Persist theme preference to localStorage whenever theme changes
   */
  useEffect(() => {
    localStorage.setItem('ecommerce-theme', state.theme);
  }, [state.theme]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

/**
 * Custom hook to access the global state context
 * Provides type-safe access to state and dispatch function
 * Throws error if used outside of AppProvider
 */
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
