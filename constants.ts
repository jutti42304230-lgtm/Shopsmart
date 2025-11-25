import { Product, Category, Banner } from './types';
import { Smartphone, Shirt, Home, Zap, ShoppingBag, Watch, Utensils, Gift } from 'lucide-react';

export const THEME_COLOR = "#f85606"; // Daraz Orange
export const THEME_COLOR_DARK = "#d04705";
export const SECONDARY_COLOR = "#2e2e54"; // Dark Purple/Navy

export const CATEGORIES = [
  { id: 1, name: "Electronics", icon: Smartphone },
  { id: 2, name: "Fashion", icon: Shirt },
  { id: 3, name: "Home & Living", icon: Home },
  { id: 4, name: "Appliances", icon: Zap },
  { id: 5, name: "Beauty", icon: Gift },
  { id: 6, name: "Accessories", icon: Watch },
  { id: 7, name: "Groceries", icon: Utensils },
  { id: 8, name: "Bags", icon: ShoppingBag },
];

export const BANNERS: Banner[] = [
  {
    id: 1,
    image: "https://picsum.photos/id/1/1200/400",
    title: "Mega Electronics Sale",
    subtitle: "Up to 70% Off on Laptops & Mobiles",
    cta: "Shop Now"
  },
  {
    id: 2,
    image: "https://picsum.photos/id/2/1200/400",
    title: "New Season Fashion",
    subtitle: "Refresh your wardrobe starting at $9.99",
    cta: "Explore"
  },
  {
    id: 3,
    image: "https://picsum.photos/id/3/1200/400",
    title: "Home Makeover",
    subtitle: "Everything you need for a cozy home",
    cta: "Decorate"
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Wireless Noise Cancelling Headphones",
    price: 89.99,
    originalPrice: 199.99,
    discount: 55,
    rating: 4.8,
    reviews: 120,
    image: "https://picsum.photos/id/4/300/300",
    category: "Electronics",
    isFlashSale: true
  },
  {
    id: 2,
    name: "Smart Watch Series 7",
    price: 249.00,
    originalPrice: 399.00,
    discount: 37,
    rating: 4.6,
    reviews: 85,
    image: "https://picsum.photos/id/8/300/300",
    category: "Electronics",
    isFlashSale: true
  },
  {
    id: 3,
    name: "Men's Casual Cotton Shirt",
    price: 25.50,
    originalPrice: 45.00,
    discount: 43,
    rating: 4.2,
    reviews: 200,
    image: "https://picsum.photos/id/20/300/300",
    category: "Fashion",
    isFlashSale: true
  },
  {
    id: 4,
    name: "Ceramic Non-Stick Pan",
    price: 35.00,
    originalPrice: 60.00,
    discount: 41,
    rating: 4.9,
    reviews: 320,
    image: "https://picsum.photos/id/30/300/300",
    category: "Home & Living",
    isFlashSale: false
  },
  {
    id: 5,
    name: "Running Sneakers Breathable",
    price: 49.99,
    originalPrice: 89.99,
    discount: 44,
    rating: 4.5,
    reviews: 45,
    image: "https://picsum.photos/id/21/300/300",
    category: "Fashion",
    isFlashSale: true
  },
  {
    id: 6,
    name: "4K LED Smart TV 55 Inch",
    price: 399.99,
    originalPrice: 599.99,
    discount: 33,
    rating: 4.7,
    reviews: 500,
    image: "https://picsum.photos/id/48/300/300",
    category: "Electronics",
    isFlashSale: false
  },
  {
    id: 7,
    name: "Bluetooth Portable Speaker",
    price: 29.99,
    originalPrice: 59.99,
    discount: 50,
    rating: 4.3,
    reviews: 88,
    image: "https://picsum.photos/id/55/300/300",
    category: "Electronics",
    isFlashSale: true
  },
  {
    id: 8,
    name: "Luxury Skin Care Set",
    price: 75.00,
    originalPrice: 120.00,
    discount: 37,
    rating: 4.9,
    reviews: 10,
    image: "https://picsum.photos/id/60/300/300",
    category: "Beauty",
    isFlashSale: false
  },
  {
    id: 9,
    name: "Gaming Keyboard Mechanical",
    price: 55.00,
    originalPrice: 99.00,
    discount: 44,
    rating: 4.6,
    reviews: 210,
    image: "https://picsum.photos/id/70/300/300",
    category: "Electronics",
    isFlashSale: true
  },
  {
    id: 10,
    name: "Stainless Steel Water Bottle",
    price: 15.00,
    originalPrice: 25.00,
    discount: 40,
    rating: 4.8,
    reviews: 600,
    image: "https://picsum.photos/id/80/300/300",
    category: "Home & Living",
    isFlashSale: false
  }
];