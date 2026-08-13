export type CategoryId = 
  | 'fruits-veg'
  | 'dairy-eggs'
  | 'bakery'
  | 'beverages'
  | 'snacks'
  | 'staples'
  | 'personal-care'
  | 'household'
  | 'meat-seafood'
  | 'frozen';

export interface Category {
  id: CategoryId;
  name: string;
  count: number;
  image: string;
  icon: string;
  description: string;
  badge?: string;
}

export interface WeightOption {
  label: string; // e.g. "500g", "1kg", "Pack of 3"
  priceMultiplier: number; // e.g. 1.0, 1.9, 2.8
}

export interface ProductNutrition {
  calories: string;
  protein: string;
  carbs: string;
  fat: string;
  fiber: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: CategoryId;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
  unit: string; // e.g. "500g", "1 L", "1 Pack"
  weightOptions?: WeightOption[];
  isOrganic?: boolean;
  isBestseller?: boolean;
  isDealOfDay?: boolean;
  isFreshToday?: boolean;
  image: string;
  galleryImages?: string[];
  description: string;
  ingredients?: string;
  nutrition?: ProductNutrition;
  storageInfo?: string;
  origin?: string;
}

export interface CartItem {
  product: Product;
  selectedWeight: string;
  price: number;
  quantity: number;
}

export interface WishlistItem {
  product: Product;
  addedAt: string;
}

export type OrderStatus = 'placed' | 'packed' | 'out_for_delivery' | 'delivered' | 'cancelled';

export interface OrderAddress {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  addressType: 'Home' | 'Work' | 'Other';
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  tax: number;
  total: number;
  status: OrderStatus;
  deliveryAddress: OrderAddress;
  deliveryOption: 'express' | 'standard';
  paymentMethod: 'upi' | 'card' | 'cod' | 'wallet';
  estimatedDelivery: string;
  trackingSteps: {
    title: string;
    description: string;
    timestamp?: string;
    completed: boolean;
    current: boolean;
  }[];
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatar: string;
  memberTier: 'Gold Member' | 'Platinum Member';
  savedAddresses: OrderAddress[];
  coins: number;
}

export interface FilterState {
  categories: CategoryId[];
  priceRange: [number, number];
  brands: string[];
  minRating: number;
  onlyOrganic: boolean;
  onlyInStock: boolean;
  onlyDiscounted: boolean;
  sortBy: 'popular' | 'price-low' | 'price-high' | 'rating' | 'discount' | 'newest';
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
  image?: string;
}
