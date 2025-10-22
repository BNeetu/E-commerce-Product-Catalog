/**
 * Product Card Component
 * 
 * Displays individual product information in a card format with:
 * - Product image, title, description, price, and rating
 * - Add to cart functionality with quantity management
 * - Wishlist toggle with heart icon
 * - Quick view modal trigger
 * - Theme-aware styling (light/dark mode)
 * - Responsive design for mobile and desktop
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Eye, Heart } from 'lucide-react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import QuickViewModal from './QuickViewModal';

interface ProductCardProps {
  product: Product;
  viewMode: 'grid' | 'list';
  onAddToCart?: (product: Product) => void;
}

export default function ProductCard({ product, viewMode, onAddToCart }: ProductCardProps) {
  const { state, dispatch } = useApp();
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const isInWishlist = state.wishlist.some(item => item.id === product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch({ type: 'ADD_TO_CART', payload: product });
    if (onAddToCart) {
      onAddToCart(product);
    }
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInWishlist) {
      dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: product.id });
    } else {
      dispatch({ type: 'ADD_TO_WISHLIST', payload: product });
    }
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsQuickViewOpen(true);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < Math.floor(rating)
            ? 'text-yellow-400 fill-current'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  if (viewMode === 'list') {
    return (
      <Link
        to={`/product/${product.id}`}
        className={`block ${state.theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-4`}
      >
        <div className="flex items-center space-x-4">
          <div className="flex-shrink-0">
            <img
              src={product.image}
              alt={product.title}
              className="h-20 w-20 object-contain rounded-lg"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className={`text-lg font-semibold ${state.theme === 'dark' ? 'text-blue-500' : 'text-gray-900'} truncate`}>
              {product.title}
            </h3>
            <p className={`text-sm ${state.theme === 'dark' ? 'text-blue-400' : 'text-gray-600'} truncate`}>{product.description}</p>
            <div className="flex items-center mt-1">
              <div className="flex items-center">
                {renderStars(product.rating.rate)}
              </div>
              <span className={`ml-2 text-sm ${state.theme === 'dark' ? 'text-blue-300' : 'text-gray-600'}`}>
                ({product.rating.count})
              </span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className={`text-lg font-bold ${state.theme === 'dark' ? 'text-blue-500' : 'text-gray-900'}`}>
                ${product.price}
              </span>
              <button
                onClick={handleAddToCart}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/product/${product.id}`}
      className={`block ${state.theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 group`}
    >
      <div className="relative">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-48 object-contain p-4 rounded-t-lg"
        />
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col space-y-2">
          <button 
            onClick={handleWishlistToggle}
            className={`rounded-full p-2 shadow-md transition-colors duration-200 ${
              isInWishlist 
                ? 'bg-red-500 text-white hover:bg-red-600' 
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Heart className={`h-4 w-4 ${isInWishlist ? 'fill-current' : ''}`} />
          </button>
          <button 
            onClick={handleQuickView}
            className="bg-white rounded-full p-2 shadow-md hover:bg-gray-50"
          >
            <Eye className="h-4 w-4 text-gray-600" />
          </button>
        </div>
      </div>
      <div className="p-4">
        <h3 className={`text-lg font-semibold ${state.theme === 'dark' ? 'text-blue-500' : 'text-gray-900'} mb-2 line-clamp-2`}>
          {product.title}
        </h3>
        <p className={`text-sm ${state.theme === 'dark' ? 'text-blue-400' : 'text-gray-600'} mb-3 line-clamp-2`}>
          {product.description}
        </p>
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {renderStars(product.rating.rate)}
          </div>
          <span className={`ml-2 text-sm ${state.theme === 'dark' ? 'text-blue-300' : 'text-gray-600'}`}>
            ({product.rating.count})
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className={`text-xl font-bold ${state.theme === 'dark' ? 'text-blue-500' : 'text-gray-900'}`}>
            ${product.price}
          </span>
          <button
            onClick={handleAddToCart}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Add</span>
          </button>
        </div>
      </div>
      
      <QuickViewModal
        product={product}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        onAddToCart={onAddToCart}
      />
    </Link>
  );
}
