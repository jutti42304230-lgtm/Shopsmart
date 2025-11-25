import React from 'react';
import { Search, ShoppingCart, Heart, User, Menu, MapPin, ChevronDown } from 'lucide-react';
import { THEME_COLOR, SECONDARY_COLOR, CATEGORIES } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 bg-white shadow-md">
      {/* Top Bar - Mini Info */}
      <div className="hidden md:flex justify-between items-center px-4 lg:px-12 py-1 text-xs text-gray-600 bg-gray-100 border-b border-gray-200">
        <div className="flex gap-4">
          <span className="hover:text-orange-500 cursor-pointer">Become a Seller</span>
          <span className="hover:text-orange-500 cursor-pointer">Help & Support</span>
          <span className="hover:text-orange-500 cursor-pointer">Daraz Logistics Partner</span>
        </div>
        <div className="flex gap-4">
          <span className="flex items-center gap-1 hover:text-orange-500 cursor-pointer">
            <MapPin size={12} /> Save More on App
          </span>
        </div>
      </div>

      {/* Main Header */}
      <div className="px-4 lg:px-12 py-3 md:py-4 flex items-center justify-between gap-4 md:gap-8">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <button className="md:hidden p-1 text-gray-600">
            <Menu size={24} />
          </button>
          <div className="text-2xl md:text-3xl font-extrabold tracking-tight cursor-pointer flex items-center" style={{ color: THEME_COLOR }}>
            ShopSmart<span className="text-black text-xl">.</span>
          </div>
        </div>

        {/* Search Bar - Hidden on small mobile initially? No, crucial for ecommerce */}
        <div className="flex-1 max-w-2xl relative hidden sm:block">
          <div className="flex rounded-md bg-gray-100 overflow-hidden border border-transparent focus-within:border-orange-500 focus-within:bg-white transition-all">
            <input 
              type="text" 
              placeholder="Search in ShopSmart..." 
              className="flex-1 bg-transparent px-4 py-2.5 outline-none text-sm text-gray-700 placeholder-gray-400"
            />
            <button className="px-5 py-2 flex items-center justify-center text-white transition-opacity hover:opacity-90" style={{ backgroundColor: THEME_COLOR }}>
              <Search size={20} />
            </button>
          </div>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4 md:gap-6 text-gray-700">
          <button className="flex items-center gap-2 hover:bg-gray-50 px-2 py-1 rounded transition-colors group">
            <User size={24} className="group-hover:text-orange-600" />
            <div className="hidden md:flex flex-col text-xs text-left">
               <span className="text-gray-400">Hello, Sign In</span>
               <span className="font-semibold group-hover:text-orange-600">My Account</span>
            </div>
          </button>
          <button className="relative hover:text-orange-600 transition-colors">
            <Heart size={24} />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">2</span>
          </button>
          <button className="relative hover:text-orange-600 transition-colors">
            <ShoppingCart size={24} />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">5</span>
          </button>
        </div>
      </div>

      {/* Mobile Search - Only visible on xs screens */}
      <div className="sm:hidden px-4 pb-3">
        <div className="flex rounded-md bg-gray-100 overflow-hidden border border-transparent focus-within:border-orange-500 focus-within:bg-white">
          <input 
            type="text" 
            placeholder="Search..." 
            className="flex-1 bg-transparent px-3 py-2 outline-none text-sm"
          />
          <button className="px-3 text-white" style={{ backgroundColor: THEME_COLOR }}>
            <Search size={18} />
          </button>
        </div>
      </div>

      {/* Categories Nav (Desktop) */}
      <div className="hidden md:block px-4 lg:px-12 text-sm font-medium text-white shadow-sm" style={{ backgroundColor: SECONDARY_COLOR }}>
         <div className="flex items-center gap-8 py-2.5 overflow-x-auto scrollbar-hide">
            <div className="flex items-center gap-1 cursor-pointer hover:text-orange-400 whitespace-nowrap">
               Categories <ChevronDown size={14}/>
            </div>
            {CATEGORIES.slice(0, 7).map(cat => (
               <a key={cat.id} href={`#cat-${cat.id}`} className="hover:text-orange-400 transition-colors whitespace-nowrap">
                 {cat.name}
               </a>
            ))}
            <a href="#flash" className="text-yellow-400 font-bold hover:text-white ml-auto">Flash Sale</a>
         </div>
      </div>
    </header>
  );
};

export default Header;