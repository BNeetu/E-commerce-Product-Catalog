import React, { useState } from 'react';
import { X, ShoppingCart, Heart, Star, Minus, Plus } from 'lucide-react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart?: (product: Product) => void;
}

export default function QuickViewModal({ product, isOpen, onClose, onAddToCart }: QuickViewModalProps) {
  const { state, dispatch } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!isOpen || !product) return null;

  const isInWishlist = state.wishlist.some(item => item.id === product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch({ type: 'ADD_TO_CART', payload: product });
    }
    if (onAddToCart) {
      onAddToCart(product);
    }
    onClose();
  };

  const handleWishlistToggle = () => {
    if (isInWishlist) {
      dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: product.id });
    } else {
      dispatch({ type: 'ADD_TO_WISHLIST', payload: product });
    }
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

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className={`${state.theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto`}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-2xl font-bold ${state.theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Quick View
            </h2>
            <button
              onClick={onClose}
              className={`${state.theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-400 hover:text-gray-600'} transition-colors duration-200`}
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-contain p-4"
                />
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div>
                <h3 className={`text-2xl font-bold mb-2 ${state.theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {product.title}
                </h3>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex items-center">
                    {renderStars(product.rating.rate)}
                  </div>
                  <span className={`text-sm ${state.theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                    ({product.rating.count} reviews)
                  </span>
                </div>
                <p className={`text-3xl font-bold ${state.theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  ${product.price}
                </p>
              </div>

              <div>
                <h4 className={`text-lg font-semibold mb-2 ${state.theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  Description
                </h4>
                <p className={`${state.theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {product.description}
                </p>
              </div>

              <div>
                <h4 className={`text-lg font-semibold mb-2 ${state.theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  Category
                </h4>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                  state.theme === 'dark' 
                    ? 'bg-gray-700 text-gray-300' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {product.category}
                </span>
              </div>

              {/* Quantity Selector */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${state.theme === 'dark' ? 'text-white' : 'text-gray-700'}`}>
                  Quantity
                </label>
                <div className="flex items-center border border-gray-300 rounded-lg w-32">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className={`p-2 hover:bg-gray-100 transition-colors duration-200 ${state.theme === 'dark' ? 'hover:bg-gray-700' : ''}`}
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className={`px-3 py-2 text-sm font-medium ${state.theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className={`p-2 hover:bg-gray-100 transition-colors duration-200 ${state.theme === 'dark' ? 'hover:bg-gray-700' : ''}`}
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="h-5 w-5" />
                  <span>Add to Cart</span>
                </button>
                <button
                  onClick={handleWishlistToggle}
                  className={`px-6 py-3 border rounded-lg transition-colors duration-200 ${
                    isInWishlist 
                      ? 'border-red-500 text-red-500 hover:bg-red-50' 
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  } ${state.theme === 'dark' ? 'hover:bg-gray-700' : ''}`}
                >
                  <Heart className={`h-5 w-5 ${isInWishlist ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

