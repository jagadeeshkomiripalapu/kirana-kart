export enum CategoryType {
  DAIRY = 'Dairy Products',
  GROCERY = 'Groceries',
  VEGETABLE = 'Vegetables'
}

export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN',
  PARTNER = 'PARTNER'
}

export type DeliveryStatus = 'Pending' | 'Assigned' | 'Picked Up' | 'Reached Destination' | 'Delivered';

export interface ProductBrand {
  id: string;
  name: string;
  image?: string; // Specific image for the brand variant
}

export interface Product {
  id: string;
  name: string;
  category: CategoryType;
  shopId?: string;
  image?: string;
  brands: ProductBrand[];
  availableUnits: string[];
  // Pricing matrix: brandId -> unit -> price
  unitPrices: Record<string, Record<string, number>>;
}

export interface Shop {
  id: string;
  name: string;
  category: CategoryType;
  image?: string; // Image for the shop/market
  address?: string; // Address for pickup points
}

export interface CartItem extends Product {
  quantity: number;
  selectedBrandId: string;
  selectedBrandName: string;
  selectedUnit: string;
  calculatedPrice: number;
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  address: string;
  city: string;
  pincode: string;
  lat?: number;
  lng?: number;
  items: CartItem[];
  itemTotal: number;
  deliveryFee: number;
  total: number;
  date: string;
  time: string;
  status: DeliveryStatus;
  assignedPartnerId?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  city?: string;
  pincode?: string;
  password?: string;
  role: UserRole;
  signupDate: string;
}

export interface Partner {
  id: string;
  name: string;
  phone: string;
  email: string;
  password?: string;
  assignedOrders: string[];
}