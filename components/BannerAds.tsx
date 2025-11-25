import React from 'react';

const BannerAds: React.FC = () => {
  return (
    <div className="px-4 md:px-12 py-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-lg overflow-hidden h-32 md:h-40 bg-pink-100 relative group cursor-pointer">
            <img src="https://picsum.photos/id/101/400/200" alt="Ad 1" className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"/>
            <div className="absolute inset-0 bg-black/10 hover:bg-transparent transition-colors"></div>
        </div>
        <div className="rounded-lg overflow-hidden h-32 md:h-40 bg-blue-100 relative group cursor-pointer">
            <img src="https://picsum.photos/id/160/400/200" alt="Ad 2" className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"/>
            <div className="absolute inset-0 bg-black/10 hover:bg-transparent transition-colors"></div>
        </div>
        <div className="rounded-lg overflow-hidden h-32 md:h-40 bg-purple-100 relative group cursor-pointer">
            <img src="https://picsum.photos/id/180/400/200" alt="Ad 3" className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"/>
            <div className="absolute inset-0 bg-black/10 hover:bg-transparent transition-colors"></div>
        </div>
      </div>
    </div>
  );
};

export default BannerAds;