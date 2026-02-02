export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  image: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  paymentMethod: 'cash' | 'card' | 'wallet';
  timestamp: Date;
  status: 'completed' | 'cancelled';
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}
