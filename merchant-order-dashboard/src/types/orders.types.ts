export type OrderStatus = "Pending" | "Paid" | "Cancelled";

export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  customerName: string;
  amount: number;
  tax: number;
  discount: number;
  status: "Pending" | "Paid" | "Cancelled";
  items: OrderItem[];
  isOffline?: boolean;   // ⭐ NEW
}

