/**
 * Main Application Component
 * 
 * This is the root component of the e-commerce application that handles:
 * - Global state management through AppProvider
 * - Routing between different pages
 * - Product data fetching and management
 * - Notification system for user feedback
 * - Theme management (light/dark mode)
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { productService } from './services/api';
import { Product } from './types';
import Header from './components/Header';
import FilterModal from './components/FilterModal';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import Wishlist from './components/Wishlist';
import Checkout from './components/Checkout';
import Notification from './components/Notification';
import './styles.css';

/**
 * Main application content component
 * Handles routing, state management, and user interactions
 */
function AppContent() {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [categories, setCategories] = useState<string[]>([]);
  const [notification, setNotification] = useState<{
    message: string;
    isVisible: boolean;
    product?: Product;
  }>({ message: '', isVisible: false });

  /**
   * Apply theme to document body for global dark mode support
   */
  useEffect(() => {
    if (state.theme === 'dark') {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [state.theme]);

  /**
   * Fetch products and categories from API on component mount
   * Handles loading states and error management
   */
  useEffect(() => {
    const fetchData = async () => {
      try {
        dispatch({ type: 'SET_LOADING', payload: true });
        const [productsData, categoriesData] = await Promise.all([
          productService.getAllProducts(),
          productService.getCategories(),
        ]);
        dispatch({ type: 'SET_PRODUCTS', payload: productsData });
        setCategories(categoriesData);
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: 'Failed to load products' });
        console.error('Error fetching data:', error);
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };

    fetchData();
  }, [dispatch]);

  /**
   * Handle search functionality
   * Updates the global search query filter
   */
  const handleSearch = (query: string) => {
    dispatch({
      type: 'UPDATE_FILTERS',
      payload: { searchQuery: query },
    });
  };

  /**
   * Toggle between grid and list view modes
   * Updates the global view mode state
   */
  const toggleViewMode = () => {
    dispatch({
      type: 'SET_VIEW_MODE',
      payload: state.viewMode === 'grid' ? 'list' : 'grid',
    });
  };

  /**
   * Show notification with optional product details
   * Used for user feedback on actions like adding to cart
   */
  const showNotification = (message: string, product?: Product) => {
    setNotification({ message, isVisible: true, product });
  };

  /**
   * Hide the current notification
   */
  const hideNotification = () => {
    setNotification({ message: '', isVisible: false, product: undefined });
  };

  /**
   * Navigate to cart page and hide notification
   * Called from notification action buttons
   */
  const handleViewCart = () => {
    hideNotification();
    navigate('/cart');
  };

  return (
    <div className={`min-h-screen transition-colors duration-200 ${state.theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Header onSearch={handleSearch} onToggleFilters={() => setIsFilterOpen(!isFilterOpen)} />
      
      <Notification
        message={notification.message}
        isVisible={notification.isVisible}
        onClose={hideNotification}
        product={notification.product}
        onViewCart={handleViewCart}
      />
      
      <div className="flex">
        {/* Filter Modal */}
        <FilterModal
          isOpen={isFilterOpen}
          onClose={() => setIsFilterOpen(false)}
          categories={categories}
        />

        {/* Main Content */}
        <main className="w-full p-6">
          <Routes>
            <Route
              path="/"
              element={<ProductList onToggleViewMode={toggleViewMode} onAddToCart={(product) => showNotification(`${product.title} added to cart!`, product)} />}
            />
            <Route path="/product/:id" element={<ProductDetail onAddToCart={(product) => showNotification(`${product.title} added to cart!`, product)} />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route
              path="*"
              element={
                <div className="text-center py-12">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    404 - Page Not Found
                  </h2>
                  <p className="text-gray-600">
                    The page you're looking for doesn't exist.
                  </p>
                </div>
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <Router>
        <AppContent />
      </Router>
    </AppProvider>
  );
}

export default App;
