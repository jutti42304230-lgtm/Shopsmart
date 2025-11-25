import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, CreditCard } from 'lucide-react';
import { SECONDARY_COLOR } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="text-white pt-10 pb-6" style={{ backgroundColor: SECONDARY_COLOR }}>
      <div className="px-4 md:px-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
        {/* Customer Care */}
        <div>
          <h3 className="text-lg font-bold mb-4">Customer Care</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="hover:text-white cursor-pointer hover:underline">Help Center</li>
            <li className="hover:text-white cursor-pointer hover:underline">How to Buy</li>
            <li className="hover:text-white cursor-pointer hover:underline">Returns & Refunds</li>
            <li className="hover:text-white cursor-pointer hover:underline">Contact Us</li>
            <li className="hover:text-white cursor-pointer hover:underline">Terms & Conditions</li>
          </ul>
        </div>

        {/* ShopSmart */}
        <div>
          <h3 className="text-lg font-bold mb-4">ShopSmart</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="hover:text-white cursor-pointer hover:underline">About Us</li>
            <li className="hover:text-white cursor-pointer hover:underline">Careers</li>
            <li className="hover:text-white cursor-pointer hover:underline">Blog</li>
            <li className="hover:text-white cursor-pointer hover:underline">Privacy Policy</li>
            <li className="hover:text-white cursor-pointer hover:underline">Digital Payments</li>
          </ul>
        </div>

        {/* Download App & Social */}
        <div>
          <h3 className="text-lg font-bold mb-4">Follow Us</h3>
          <div className="flex gap-4 mb-6">
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><Facebook size={20} /></a>
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><Twitter size={20} /></a>
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><Instagram size={20} /></a>
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><Linkedin size={20} /></a>
          </div>
          <h3 className="text-lg font-bold mb-2">Verified by</h3>
           <div className="flex items-center gap-2 text-gray-400 text-xs">
              <div className="border border-gray-500 px-2 py-1 rounded">PCI DSS</div>
              <div className="border border-gray-500 px-2 py-1 rounded">SSL Secure</div>
           </div>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-bold mb-4">Newsletter</h3>
          <p className="text-sm text-gray-300 mb-3">Subscribe to get special offers and daily deals.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Your Email" 
              className="flex-1 px-3 py-2 rounded text-gray-900 outline-none focus:ring-2 focus:ring-orange-500"
            />
            <button className="bg-orange-600 hover:bg-orange-700 px-4 py-2 rounded text-sm font-bold transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 md:px-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-gray-400">© 2024 ShopSmart. All Rights Reserved.</p>
        <div className="flex gap-3 text-gray-400">
           <CreditCard size={28} />
           <span className="text-2xl font-bold italic font-serif">VISA</span>
           <span className="text-2xl font-bold font-sans">PayPal</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;