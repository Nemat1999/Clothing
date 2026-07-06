export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'men' | 'women' | 'decor';
  image: string;
  rating: number;
  reviewsCount: number;
  details: string[];
  sizes?: string[];
  colors?: string[];
  stylistTip: string;
}

export interface CartItem {
  id: string; // Unique combination of product.id + selectedSize + selectedColor
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface Message {
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
