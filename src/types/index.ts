export type Money = number;

export interface ProductVariantOption {
  label: string;
  value: string;
  swatch?: string;
  stock?: number;
}

export interface Review {
  id: string;
  product: string;
  author: string;
  avatarInitials: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  status: 'approved' | 'pending' | 'rejected';
  pinned?: boolean;
  reply?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  brand: string;
  category: string;
  sku: string;
  price: Money;
  oldPrice?: Money;
  rating: number;
  reviewCount: number;
  images: string[];
  colors: ProductVariantOption[];
  sizes: string[];
  stock: number;
  reserved: number;
  incoming: number;
  weight: string;
  tags: string[];
  featured: boolean;
  status: 'active' | 'draft' | 'archived' | 'scheduled';
  createdAt: string;
  sold: number;
  hasVideo?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  blurb: string;
  icon: string;
  count: number;
  accent: string;
  image: string;
  featured: boolean;
  parent?: string;
  visible: boolean;
}

export interface CartLine {
  productId: string;
  qty: number;
  color?: string;
  size?: string;
}

export type OrderStage =
'Order Received' |
'Payment Confirmed' |
'Processing' |
'Packed' |
'Shipped' |
'Out for Delivery' |
'Delivered';

export interface Order {
  id: string;
  customer: string;
  email: string;
  date: string;
  total: Money;
  items: {name: string;qty: number;price: Money;image: string;}[];
  stage: OrderStage;
  payment: 'M-Pesa' | 'Credit Card' | 'Debit Card' | 'Bank Transfer' | 'Cash on Delivery';
  paymentStatus: 'paid' | 'pending' | 'refunded' | 'failed';
  tracking: string;
  eta: string;
  address: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  initials: string;
  orders: number;
  spent: Money;
  loyalty: number;
  joined: string;
  city: string;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
}

export interface Discount {
  id: string;
  code: string;
  type: 'Percentage' | 'Fixed' | 'Flash sale' | 'Bundle' | 'Referral' | 'Automatic';
  value: string;
  used: number;
  limit: number;
  expires: string;
  status: 'active' | 'scheduled' | 'expired';
  scope: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'error' | 'info';
}