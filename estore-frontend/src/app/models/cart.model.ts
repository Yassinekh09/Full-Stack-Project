import { Product } from './product.model';

export interface CartItem {
  id: number;
  quantity: number;
  unitPrice: number;
  product: Product;
}

export interface Cart {
  id: number;
  userId: number;
  items: CartItem[];
  totalAmount: number;
}
