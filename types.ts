export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  isFlashSale?: boolean;
}

export interface Category {
  id: number;
  name: string;
  icon: string; // URL or icon component name
  color?: string;
}

export interface Banner {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  cta: string;
}

export enum ChatSender {
  USER = 'user',
  BOT = 'bot'
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: ChatSender;
  timestamp: Date;
}