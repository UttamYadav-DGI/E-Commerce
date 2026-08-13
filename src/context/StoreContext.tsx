import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Product, 
  CartItem, 
  WishlistItem, 
  Order, 
  UserProfile, 
  CategoryId, 
  ToastMessage, 
  OrderStatus,
  OrderAddress 
} from '../types';
import { mockProducts } from '../data/mockProducts';
import { loadStorage, saveStorage } from '../utils/storage';
import { validateCoupon } from '../utils/formatters';

export type ViewMode = 'home' | 'shop' | 'deals' | 'fresh' | 'dashboard' | 'admin' | 'checkout';

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: WishlistItem[];
  orders: Order[];
  user: UserProfile;
  currentView: ViewMode;
  selectedCategory: CategoryId | null;
  selectedProduct: Product | null;
  quickViewProduct: Product | null;
  cartOpen: boolean;
  searchOpen: boolean;
  searchQuery: string;
  toasts: ToastMessage[];
  appliedCoupon: { code: string; discount: number; message: string } | null;
  
  // Navigation & Modals
  setCurrentView: (view: ViewMode, categoryId?: CategoryId | null) => void;
  setSelectedProduct: (product: Product | null) => void;
  setQuickViewProduct: (product: Product | null) => void;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setSearchQuery: (query: string) => void;
  
  // Cart Actions
  addToCart: (product: Product, selectedWeight?: string, quantity?: number) => void;
  removeFromCart: (productId: string, weight: string) => void;
  updateQuantity: (productId: string, weight: string, delta: number) => void;
  clearCart: () => void;
  cartSubtotal: number;
  cartTotalCount: number;
  
  // Wishlist Actions
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  
  // Coupons
  applyCouponCode: (code: string) => { success: boolean; message: string };
  removeCouponCode: () => void;
  
  // Orders & Checkout
  placeOrder: (
    address: OrderAddress, 
    deliveryOption: 'express' | 'standard', 
    paymentMethod: 'upi' | 'card' | 'cod' | 'wallet'
  ) => Order;
  activeOrderForTracking: Order | null;
  setActiveOrderForTracking: (order: Order | null) => void;
  
  // Admin Operations
  addProduct: (product: Product) => void;
  updateProductStock: (productId: string, newStock: number) => void;
  updateOrderStatus: (orderId: string, newStatus: OrderStatus) => void;
  
  // Toasts
  showToast: (title: string, message: string, type?: ToastMessage['type'], image?: string) => void;
  removeToast: (id: string) => void;
}

const initialUser: UserProfile = {
  name: 'Ananya Sharma',
  email: 'ananya.sharma@example.com',
  phone: '+91 98765 43210',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  memberTier: 'Gold Member',
  coins: 450,
  savedAddresses: [
    {
      fullName: 'Ananya Sharma',
      phone: '+91 98765 43210',
      street: 'Flat 402, Green Valley Apartments, Indiranagar 10th Main',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560038',
      addressType: 'Home'
    },
    {
      fullName: 'Ananya Sharma (Office)',
      phone: '+91 98765 43210',
      street: 'Tech Park Tower B, 5th Floor, Outer Ring Road',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560103',
      addressType: 'Work'
    }
  ]
};

const initialMockOrders: Order[] = [
  {
    id: 'ORD-8921',
    date: new Date(Date.now() - 86400000 * 2).toISOString(),
    items: [
      {
        product: mockProducts[0],
        selectedWeight: '500g',
        price: 49,
        quantity: 2
      },
      {
        product: mockProducts[4],
        selectedWeight: '1 Litre Bottle',
        price: 85,
        quantity: 1
      }
    ],
    subtotal: 183,
    discount: 20,
    deliveryFee: 0,
    tax: 9,
    total: 172,
    status: 'delivered',
    deliveryAddress: initialUser.savedAddresses[0],
    deliveryOption: 'express',
    paymentMethod: 'upi',
    estimatedDelivery: 'Delivered in 14 mins',
    trackingSteps: [
      { title: 'Order Placed', description: 'Payment verified', completed: true, current: false },
      { title: 'Packed at Store', description: 'Checked for fresh quality', completed: true, current: false },
      { title: 'Out for Delivery', description: 'Rider assigned', completed: true, current: false },
      { title: 'Delivered', description: 'Handed to customer', completed: true, current: true }
    ]
  }
];

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // State
  const [products, setProducts] = useState<Product[]>(() => loadStorage('products', mockProducts));
  const [cart, setCart] = useState<CartItem[]>(() => loadStorage('cart', []));
  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => loadStorage('wishlist', []));
  const [orders, setOrders] = useState<Order[]>(() => loadStorage('orders', initialMockOrders));
  const [user] = useState<UserProfile>(initialUser);
  const [currentView, setCurrentViewRaw] = useState<ViewMode>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number; message: string } | null>(null);
  const [activeOrderForTracking, setActiveOrderForTracking] = useState<Order | null>(null);

  // Sync state to LocalStorage
  useEffect(() => { saveStorage('products', products); }, [products]);
  useEffect(() => { saveStorage('cart', cart); }, [cart]);
  useEffect(() => { saveStorage('wishlist', wishlist); }, [wishlist]);
  useEffect(() => { saveStorage('orders', orders); }, [orders]);

  // Toast System
  const showToast = (title: string, message: string, type: ToastMessage['type'] = 'success', image?: string) => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    const newToast: ToastMessage = { id, title, message, type, image };
    setToasts(prev => [newToast, ...prev].slice(0, 4));
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // View Navigation
  const setCurrentView = (view: ViewMode, categoryId?: CategoryId | null) => {
    setCurrentViewRaw(view);
    if (categoryId !== undefined) {
      setSelectedCategory(categoryId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cart operations
  const addToCart = (product: Product, selectedWeight?: string, quantity = 1) => {
    const weight = selectedWeight || product.unit;
    let unitPrice = product.price;

    if (product.weightOptions && selectedWeight) {
      const option = product.weightOptions.find(w => w.label === selectedWeight);
      if (option) {
        unitPrice = Math.round(product.price * option.priceMultiplier);
      }
    }

    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(
        item => item.product.id === product.id && item.selectedWeight === weight
      );
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prevCart, { product, selectedWeight: weight, price: unitPrice, quantity }];
    });

    showToast('Added to Cart 🛒', `${product.name} (${weight}) x${quantity}`, 'success', product.image);
  };

  const removeFromCart = (productId: string, weight: string) => {
    setCart(prev => prev.filter(item => !(item.product.id === productId && item.selectedWeight === weight)));
  };

  const updateQuantity = (productId: string, weight: string, delta: number) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.product.id === productId && item.selectedWeight === weight) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean) as CartItem[];
    });
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartTotalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Wishlist
  const toggleWishlist = (product: Product) => {
    const exists = wishlist.some(w => w.product.id === product.id);
    if (exists) {
      setWishlist(prev => prev.filter(w => w.product.id !== product.id));
      showToast('Removed from Wishlist', product.name, 'info');
    } else {
      setWishlist(prev => [{ product, addedAt: new Date().toISOString() }, ...prev]);
      showToast('Saved to Wishlist ❤️', product.name, 'success', product.image);
    }
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some(w => w.product.id === productId);
  };

  // Coupons
  const applyCouponCode = (code: string) => {
    const res = validateCoupon(code, cartSubtotal);
    if (res.isValid) {
      setAppliedCoupon({
        code: res.code,
        discount: res.discountValue,
        message: res.message
      });
      showToast('Coupon Applied! 🎉', res.message, 'success');
      return { success: true, message: res.message };
    } else {
      showToast('Coupon Error', res.message, 'error');
      return { success: false, message: res.message };
    }
  };

  const removeCouponCode = () => {
    setAppliedCoupon(null);
    showToast('Coupon Removed', 'Standard pricing restored.', 'info');
  };

  // Checkout & Orders
  const placeOrder = (
    address: OrderAddress, 
    deliveryOption: 'express' | 'standard', 
    paymentMethod: 'upi' | 'card' | 'cod' | 'wallet'
  ): Order => {
    const subtotal = cartSubtotal;
    const discount = appliedCoupon ? appliedCoupon.discount : 0;
    const deliveryFee = subtotal > 499 || deliveryOption === 'standard' ? 0 : 29;
    const tax = Math.round((subtotal - discount) * 0.05);
    const total = Math.max(0, subtotal - discount + deliveryFee + tax);

    const newOrder: Order = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString(),
      items: [...cart],
      subtotal,
      discount,
      deliveryFee,
      tax,
      total,
      status: 'placed',
      deliveryAddress: address,
      deliveryOption,
      paymentMethod,
      estimatedDelivery: deliveryOption === 'express' ? 'Arriving in 15 mins' : 'Today Evening, 6:00 PM - 8:00 PM',
      trackingSteps: [
        { title: 'Order Placed', description: 'Payment authorized & verified', completed: true, current: true },
        { title: 'Packing at Store', description: 'Selecting freshest batch', completed: false, current: false },
        { title: 'Out for Delivery', description: 'Delivery partner assigned', completed: false, current: false },
        { title: 'Delivered', description: 'Handed at doorstep', completed: false, current: false }
      ]
    };

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    setActiveOrderForTracking(newOrder);
    return newOrder;
  };

  // Admin Actions
  const addProduct = (newProd: Product) => {
    setProducts(prev => [newProd, ...prev]);
    showToast('Product Added', `${newProd.name} added to inventory.`, 'success');
  };

  const updateProductStock = (productId: string, newStock: number) => {
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        return {
          ...p,
          stockCount: newStock,
          inStock: newStock > 0
        };
      }
      return p;
    }));
    showToast('Stock Updated', `Inventory updated successfully.`, 'info');
  };

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        const steps = [...o.trackingSteps];
        if (newStatus === 'packed') {
          steps[0].completed = true; steps[0].current = false;
          steps[1].completed = true; steps[1].current = true;
        } else if (newStatus === 'out_for_delivery') {
          steps[0].completed = true; steps[0].current = false;
          steps[1].completed = true; steps[1].current = false;
          steps[2].completed = true; steps[2].current = true;
        } else if (newStatus === 'delivered') {
          steps.forEach(s => { s.completed = true; s.current = false; });
          steps[3].current = true;
        }
        return { ...o, status: newStatus, trackingSteps: steps };
      }
      return o;
    }));
    showToast('Order Status Updated', `Order ${orderId} marked as ${newStatus}.`, 'info');
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        wishlist,
        orders,
        user,
        currentView,
        selectedCategory,
        selectedProduct,
        quickViewProduct,
        cartOpen,
        searchOpen,
        searchQuery,
        toasts,
        appliedCoupon,
        setCurrentView,
        setSelectedProduct,
        setQuickViewProduct,
        setCartOpen,
        setSearchOpen,
        setSearchQuery,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartSubtotal,
        cartTotalCount,
        toggleWishlist,
        isInWishlist,
        applyCouponCode,
        removeCouponCode,
        placeOrder,
        activeOrderForTracking,
        setActiveOrderForTracking,
        addProduct,
        updateProductStock,
        updateOrderStatus,
        showToast,
        removeToast
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
