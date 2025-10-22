import React from 'react';
import { X, Filter } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: string[];
}

export default function FilterModal({ isOpen, onClose, categories }: FilterModalProps) {
  const { state, dispatch } = useApp();
  const { filters } = state;

  const handleCategoryChange = (category: string) => {
    dispatch({
      type: 'UPDATE_FILTERS',
      payload: { category: category === filters.category ? '' : category },
    });
  };

  const handlePriceRangeChange = (index: number, value: number) => {
    const newRange: [number, number] = [...filters.priceRange];
    newRange[index] = value;
    dispatch({
      type: 'UPDATE_FILTERS',
      payload: { priceRange: newRange },
    });
  };

  const handleRatingChange = (rating: number) => {
    dispatch({
      type: 'UPDATE_FILTERS',
      payload: { rating: rating === filters.rating ? 0 : rating },
    });
  };

  const clearFilters = () => {
    dispatch({
      type: 'UPDATE_FILTERS',
      payload: {
        category: '',
        priceRange: [0, 1000],
        rating: 0,
        searchQuery: '',
      },
    });
  };

  const hasActiveFilters = 
    filters.category || 
    filters.rating > 0 || 
    filters.priceRange[0] > 0 || 
    filters.priceRange[1] < 1000;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className={`${state.theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto`}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-xl font-semibold ${state.theme === 'dark' ? 'text-blue-500' : 'text-gray-900'} flex items-center`}>
              <Filter className="h-5 w-5 mr-2" />
              Filters
            </h2>
            <button
              onClick={onClose}
              className={`${state.theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-400 hover:text-gray-600'} transition-colors duration-200`}
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Clear filters */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="w-full mb-6 px-4 py-2 text-sm text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors duration-200"
            >
              Clear All Filters
            </button>
          )}

          {/* Categories */}
          <div className="mb-6">
            <h3 className={`text-lg font-medium ${state.theme === 'dark' ? 'text-blue-500' : 'text-gray-900'} mb-3`}>Categories</h3>
            <div className="space-y-2">
              {categories.map((category) => (
                <label
                  key={category}
                  className="flex items-center cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={filters.category === category}
                    onChange={() => handleCategoryChange(category)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className={`ml-2 text-sm ${state.theme === 'dark' ? 'text-blue-400' : 'text-gray-700'} capitalize`}>
                    {category}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="mb-6">
            <h3 className={`text-lg font-medium ${state.theme === 'dark' ? 'text-blue-500' : 'text-gray-900'} mb-3`}>Price Range</h3>
            <div className="space-y-4">
              <div>
                <label className={`block text-sm ${state.theme === 'dark' ? 'text-blue-400' : 'text-gray-700'} mb-1`}>
                  Min Price: ${filters.priceRange[0]}
                </label>
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={filters.priceRange[0]}
                  onChange={(e) => handlePriceRangeChange(0, parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
              <div>
                <label className={`block text-sm ${state.theme === 'dark' ? 'text-blue-400' : 'text-gray-700'} mb-1`}>
                  Max Price: ${filters.priceRange[1]}
                </label>
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={filters.priceRange[1]}
                  onChange={(e) => handlePriceRangeChange(1, parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Rating */}
          <div className="mb-6">
            <h3 className={`text-lg font-medium ${state.theme === 'dark' ? 'text-blue-500' : 'text-gray-900'} mb-3`}>Rating</h3>
            <div className="space-y-2">
              {[4, 3, 2, 1].map((rating) => (
                <label
                  key={rating}
                  className="flex items-center cursor-pointer"
                >
                  <input
                    type="radio"
                    name="rating"
                    checked={filters.rating === rating}
                    onChange={() => handleRatingChange(rating)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <span className={`ml-2 text-sm ${state.theme === 'dark' ? 'text-blue-400' : 'text-gray-700'}`}>
                    {rating}+ stars
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Apply Button */}
          <div className="flex justify-end space-x-3">
            <button
              onClick={onClose}
              className={`px-4 py-2 border rounded-lg transition-colors duration-200 ${
                state.theme === 'dark' 
                  ? 'text-gray-300 border-gray-600 hover:bg-gray-700' 
                  : 'text-gray-700 border-gray-300 hover:bg-gray-50'
              }`}
            >
              Cancel
            </button>
            <button
              onClick={onClose}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
