import React from 'react';

interface SkeletonLoaderProps {
  type?: 'product-card' | 'product-list' | 'product-detail';
  count?: number;
}

export default function SkeletonLoader({ type = 'product-card', count = 1 }: SkeletonLoaderProps) {
  const renderProductCardSkeleton = () => (
    <div className="bg-white rounded-lg shadow-md animate-pulse">
      <div className="h-48 bg-gray-300 rounded-t-lg"></div>
      <div className="p-4">
        <div className="h-4 bg-gray-300 rounded mb-2"></div>
        <div className="h-3 bg-gray-300 rounded mb-3 w-3/4"></div>
        <div className="flex items-center mb-3">
          <div className="flex space-x-1">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-4 w-4 bg-gray-300 rounded"></div>
            ))}
          </div>
          <div className="ml-2 h-3 w-8 bg-gray-300 rounded"></div>
        </div>
        <div className="flex items-center justify-between">
          <div className="h-6 w-16 bg-gray-300 rounded"></div>
          <div className="h-8 w-20 bg-gray-300 rounded"></div>
        </div>
      </div>
    </div>
  );

  const renderProductListSkeleton = () => (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-4 animate-pulse">
      <div className="flex items-center space-x-4">
        <div className="flex-shrink-0">
          <div className="h-20 w-20 bg-gray-300 rounded-lg"></div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="h-5 bg-gray-300 rounded mb-2"></div>
          <div className="h-3 bg-gray-300 rounded mb-1 w-3/4"></div>
          <div className="flex items-center mt-1">
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-3 w-3 bg-gray-300 rounded"></div>
              ))}
            </div>
            <div className="ml-2 h-3 w-8 bg-gray-300 rounded"></div>
          </div>
          <div className="flex items-center justify-between mt-2">
            <div className="h-5 w-16 bg-gray-300 rounded"></div>
            <div className="h-8 w-24 bg-gray-300 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProductDetailSkeleton = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Image skeleton */}
        <div className="space-y-4">
          <div className="h-96 bg-gray-300 rounded-lg"></div>
          <div className="flex space-x-2">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-20 w-20 bg-gray-300 rounded-lg"></div>
            ))}
          </div>
        </div>
        
        {/* Content skeleton */}
        <div className="space-y-6">
          <div>
            <div className="h-8 bg-gray-300 rounded mb-4"></div>
            <div className="h-4 bg-gray-300 rounded mb-2"></div>
            <div className="h-4 bg-gray-300 rounded mb-2 w-3/4"></div>
            <div className="h-4 bg-gray-300 rounded w-1/2"></div>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-5 w-5 bg-gray-300 rounded"></div>
              ))}
            </div>
            <div className="h-4 w-16 bg-gray-300 rounded"></div>
          </div>
          
          <div className="h-12 w-32 bg-gray-300 rounded"></div>
          
          <div className="space-y-4">
            <div className="h-4 bg-gray-300 rounded"></div>
            <div className="h-4 bg-gray-300 rounded w-3/4"></div>
            <div className="h-4 bg-gray-300 rounded w-1/2"></div>
          </div>
          
          <div className="flex space-x-3">
            <div className="h-12 flex-1 bg-gray-300 rounded"></div>
            <div className="h-12 w-12 bg-gray-300 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSkeleton = () => {
    switch (type) {
      case 'product-list':
        return renderProductListSkeleton();
      case 'product-detail':
        return renderProductDetailSkeleton();
      default:
        return renderProductCardSkeleton();
    }
  };

  if (count === 1) {
    return renderSkeleton();
  }

  return (
    <div className={type === 'product-detail' ? '' : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'}>
      {[...Array(count)].map((_, index) => (
        <div key={index}>
          {renderSkeleton()}
        </div>
      ))}
    </div>
  );
}

