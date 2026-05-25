export type WorkCategory = "Торты" | "Капкейки" | "Пирожные" | "Десерты";
export type ProductCategory = "Торты" | "Капкейки" | "Десерты на вынос";
export type OrderStatus = "new" | "processed";

export interface Work {
  id: string;
  title: string;
  category: WorkCategory;
  imageUrl: string;
  description: string;
  height: number;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  weight: string;
  imageUrl: string;
  description: string;
}

export interface Order {
  id: string;
  name: string;
  phone: string;
  email?: string;
  orderDetails: string;
  eventDate?: string;
  status: OrderStatus;
  createdAt: string;
}

export interface OrderPayload {
  name: string;
  phone: string;
  email?: string;
  orderDetails: string;
  eventDate?: string;
  referenceImage?: string;
  referenceLabel?: string;
  selectedProduct?: string;
}
