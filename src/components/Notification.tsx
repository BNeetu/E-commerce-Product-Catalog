/**
 * Custom Notification Component
 * 
 * Displays enhanced "Add to Cart" notifications with:
 * - Modern design with gradient header
 * - Product details (image, title, price)
 * - Action buttons (View Cart, Continue Shopping)
 * - Auto-dismissal with progress bar animation
 * - Smooth slide-in animation
 * - Customizable duration and content
 */

import React, { useEffect } from 'react';
import { CheckCircle, X, ShoppingCart, Eye } from 'lucide-react';
import { Product } from '../types';

interface NotificationProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
  duration?: number;
  product?: Product;
  onViewCart?: () => void;
}

export default function Notification({ 
  message, 
  isVisible, 
  onClose, 
  duration = 4000,
  product,
  onViewCart
}: NotificationProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed top-4 right-4 z-50 transform transition-all duration-300 ease-in-out animate-slide-in">
      <div className="bg-white border border-gray-200 rounded-xl shadow-2xl overflow-hidden min-w-96 max-w-md">
        {/* Header with success indicator */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-white" />
              <span className="text-white font-semibold text-sm">Added to Cart</span>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition-colors duration-200 p-1 rounded-full hover:bg-white hover:bg-opacity-20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {product && (
            <div className="flex items-start space-x-4 mb-4">
              <div className="flex-shrink-0">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-16 w-16 object-contain rounded-lg border border-gray-200"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-gray-900 line-clamp-2 mb-1">
                  {product.title}
                </h4>
                <p className="text-lg font-bold text-green-600">
                  ${product.price}
                </p>
              </div>
            </div>
          )}

          <p className="text-gray-700 text-sm mb-4">
            {message}
          </p>

          {/* Action buttons */}
          <div className="flex space-x-3">
            {onViewCart && (
              <button
                onClick={onViewCart}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center space-x-2 text-sm font-medium"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>View Cart</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center space-x-2 text-sm font-medium"
            >
              <Eye className="h-4 w-4" />
              <span>Continue</span>
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-1 bg-gray-200">
          <div 
            className="h-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-100 ease-linear notification-progress"
            style={{
              animationDuration: `${duration}ms`
            }}
          />
        </div>
      </div>
    </div>
  );
}
