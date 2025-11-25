import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { THEME_COLOR } from '../constants';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-100 flex flex-col h-full group cursor-pointer">
      <div className="relative pt-[100%] bg-gray-100 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="absolute top-0 left-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.discount && (
          <div className="absolute top-2 left-2 text-white text-xs font-bold px-2 py-1 rounded" style={{ backgroundColor: THEME_COLOR }}>
            -{product.discount}%
          </div>
        )}
      </div>
      
      <div className="p-3 flex flex-col flex-grow">
        <h3 className="text-sm text-gray-800 line-clamp-2 mb-1 group-hover:text-orange-600 transition-colors h-10">
          {product.name}
        </h3>
        
        <div className="flex items-center gap-1 mb-2">
          <Star size={12} className="text-yellow-400 fill-yellow-400" />
          <span className="text-xs text-gray-500">{product.rating}/5 ({product.reviews})</span>
        </div>

        <div className="mt-auto">
          <div className="flex flex-col">
             <span className="text-lg font-bold text-orange-600">${product.price.toFixed(2)}</span>
             {product.originalPrice && (
               <span className="text-xs text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
             )}
          </div>
          
          <div className="mt-3 flex gap-2">
             {/* Invisible button that appears on hover could be a nice touch, but let's make it always visible for mobile UX */}
             <button 
                className="flex-1 py-1.5 px-3 rounded text-sm font-medium border transition-colors hover:bg-gray-50 text-gray-700 border-gray-300"
             >
               Buy Now
             </button>
             <button 
                className="p-1.5 rounded border border-orange-200 text-orange-600 hover:bg-orange-50 transition-colors"
                title="Add to Cart"
             >
                <ShoppingCart size={18} />
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;