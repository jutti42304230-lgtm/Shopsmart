import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryIcons from './components/CategoryIcons';
import FlashSale from './components/FlashSale';
import BannerAds from './components/BannerAds';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import AIChatBot from './components/AIChatBot';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900">
      {/* Header and Nav */}
      <Header />
      
      {/* Main Content */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto">
        <Hero />
        <CategoryIcons />
        <FlashSale />
        <BannerAds />
        <ProductGrid />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating AI Assistant */}
      <AIChatBot />
    </div>
  );
};

export default App;