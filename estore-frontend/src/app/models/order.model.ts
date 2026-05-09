export interface OrderItem {
  id: number;
  quantity: number;
  unitPrice: number;
  productName: string;
}

export interface Order {
  id: number;
  orderDate: string;
  totalAmount: number;
  status: string;
  items: OrderItem[];
}
