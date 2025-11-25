import React from 'react';
import { CATEGORIES } from '../constants';

const CategoryIcons: React.FC = () => {
  return (
    <div className="px-4 md:px-12 py-6">
      <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          return (
            <div key={cat.id} className="flex flex-col items-center gap-2 group cursor-pointer">
              <div className="w-14 h-14 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100 group-hover:shadow-md group-hover:-translate-y-1 transition-all duration-300">
                <Icon size={24} className="text-gray-600 group-hover:text-orange-600 md:w-8 md:h-8" />
              </div>
              <span className="text-xs md:text-sm text-gray-700 text-center font-medium group-hover:text-orange-600 transition-colors">
                {cat.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryIcons;