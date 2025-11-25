import React, { useState, useEffect } from 'react';
import { ChevronRight, Timer } from 'lucide-react';
import { THEME_COLOR, PRODUCTS } from '../constants';
import ProductCard from './ProductCard';

const FlashSale: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(3600 * 12); // 12 hours in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return (
      <div className="flex gap-2 items-center text-white font-bold text-sm md:text-base">
        <div className="bg-red-600 px-2 py-1 rounded">{String(h).padStart(2, '0')}</div>
        <span className="text-gray-400">:</span>
        <div className="bg-red-600 px-2 py-1 rounded">{String(m).padStart(2, '0')}</div>
        <span className="text-gray-400">:</span>
        <div className="bg-red-600 px-2 py-1 rounded">{String(s).padStart(2, '0')}</div>
      </div>
    );
  };

  const flashProducts = PRODUCTS.filter(p => p.isFlashSale).slice(0, 6);

  return (
    <div className="md:px-12 py-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 pb-3 mb-4 gap-3">
          <div className="flex items-center gap-4 md:gap-8">
            <h2 className="text-xl font-bold text-orange-600">Flash Sale</h2>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500 uppercase font-semibold hidden sm:inline">Ending in</span>
              {formatTime(timeLeft)}
            </div>
          </div>
          <button className="text-orange-500 text-sm font-semibold border border-orange-500 px-4 py-1.5 rounded hover:bg-orange-50 transition-colors flex items-center justify-center gap-1">
            SHOP ALL PRODUCTS <ChevronRight size={14} />
          </button>
        </div>

        {/* Product Row (Horizontal Scroll on Mobile) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
           {flashProducts.map(product => (
             <ProductCard key={product.id} product={product} />
           ))}
        </div>
      </div>
    </div>
  );
};

export default FlashSale;