import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { PRODUCTS } from '../constants';

const ProductGrid: React.FC = () => {
  const [visibleCount, setVisibleCount] = useState(10);
  
  // Sort by ID reversed or random for variety in demo
  const displayedProducts = [...PRODUCTS].sort(() => 0.5 - Math.random()).slice(0, visibleCount);

  return (
    <div className="px-4 md:px-12 py-6">
      <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4">Just For You</h2>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
        {displayedProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      {visibleCount < 20 && (
         <div className="flex justify-center mt-8">
            <button 
              onClick={() => setVisibleCount(prev => prev + 5)}
              className="px-12 py-3 border border-orange-500 text-orange-600 font-semibold rounded hover:bg-orange-50 transition-colors uppercase text-sm tracking-wide"
            >
              Load More
            </button>
         </div>
      )}
    </div>
  );
};

export default ProductGrid;