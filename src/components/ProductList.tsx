import React, { useMemo } from 'react';
import { Grid, List, Loader } from 'lucide-react';
import ProductCard from './ProductCard';
import SkeletonLoader from './SkeletonLoader';
import { useApp } from '../context/AppContext';
import { Product } from '../types';

interface ProductListProps {
  onToggleViewMode: () => void;
  onAddToCart?: (product: Product) => void;
}

export default function ProductList({ onToggleViewMode, onAddToCart }: ProductListProps) {
  const { state } = useApp();
  const { products, filters, loading, viewMode } = state;

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter((product) => {
      // Category filter
      if (filters.category && product.category !== filters.category) {
        return false;
      }

      // Price range filter
      if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
        return false;
      }

      // Rating filter
      if (filters.rating > 0 && product.rating.rate < filters.rating) {
        return false;
      }

      // Search query filter
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        return (
          product.title.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query)
        );
      }

      return true;
    });

    // Sort products (you can add sorting logic here based on state.sortBy)
    // For now, we'll keep the default order

    return filtered;
  }, [products, filters]);

  if (loading) {
    return (
      <div className="space-y-4">
        {/* Header skeleton */}
        <div className="flex justify-between items-center">
          <div className="h-6 w-32 bg-gray-300 rounded animate-pulse"></div>
          <div className="h-10 w-24 bg-gray-300 rounded animate-pulse"></div>
        </div>
        
        {/* Products skeleton */}
        <SkeletonLoader type="product-card" count={8} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header with view toggle and product count */}
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <h2 className={`text-xl font-semibold ${state.theme === 'dark' ? 'text-blue-500' : 'text-gray-900'}`}>
            Products ({filteredAndSortedProducts.length})
          </h2>
          {filters.searchQuery && (
            <span className={`text-sm ${state.theme === 'dark' ? 'text-blue-400' : 'text-gray-600'}`}>
              Results for "{filters.searchQuery}"
            </span>
          )}
        </div>
        <button
          onClick={onToggleViewMode}
          className={`flex items-center space-x-2 px-3 py-2 border rounded-lg transition-colors duration-200 ${
            state.theme === 'dark' 
              ? 'text-gray-300 hover:text-white border-gray-600 hover:bg-gray-700' 
              : 'text-gray-600 hover:text-gray-900 border-gray-300 hover:bg-gray-50'
          }`}
        >
          {viewMode === 'grid' ? (
            <>
              <List className="h-4 w-4" />
              <span>List View</span>
            </>
          ) : (
            <>
              <Grid className="h-4 w-4" />
              <span>Grid View</span>
            </>
          )}
        </button>
      </div>

      {/* Products Grid/List */}
      {filteredAndSortedProducts.length === 0 ? (
        <div className="text-center py-12">
          <div className={`${state.theme === 'dark' ? 'text-gray-600' : 'text-gray-400'} mb-4`}>
            <Grid className="h-16 w-16 mx-auto" />
          </div>
          <h3 className={`text-lg font-medium ${state.theme === 'dark' ? 'text-blue-500' : 'text-gray-900'} mb-2`}>
            No products found
          </h3>
          <p className={`${state.theme === 'dark' ? 'text-blue-400' : 'text-gray-600'}`}>
            Try adjusting your filters or search terms
          </p>
        </div>
      ) : (
        <div
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              : 'space-y-4'
          }
        >
          {filteredAndSortedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              viewMode={viewMode}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
}
