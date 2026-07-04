export interface Product {
  id: string;
  name: string;
  description: string;
  price_per_day: number;
  image_url: string;
  category: string;
  available: boolean;
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  rentalDays: number;
}

export interface OrderDetails {
  name: string;
  companyName?: string;
  phone: string;
  address: string;
  notes?: string;
  rentalDurationDays: number;
  startDate: string;
}

export interface OrderSummary {
  items: CartItem[];
  customer: OrderDetails;
  totalPrice: number;
  createdAt: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  description: string;
  image_url: string;
  category: string;
  completionYear: string;
}
