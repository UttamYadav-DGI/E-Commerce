import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { ProductCard } from '../shop/ProductCard';
import { 
  User, 
  Package, 
  Heart, 
  MapPin, 
  Coins, 
  Truck, 
  CheckCircle2, 
  Clock, 
  ShoppingBag, 
  LogOut,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const UserDashboard: React.FC = () => {
  const { 
    user, 
    orders, 
    wishlist, 
    activeOrderForTracking, 
    setActiveOrderForTracking, 
    addToCart, 
    setCurrentView 
  } = useStore();

  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'wishlist' | 'addresses'>('orders');

  const trackingOrder = activeOrderForTracking || orders[0];

  return (
    <div className="py-10 bg-surface-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* User Top Profile Header */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-16 h-16 rounded-2xl object-cover ring-4 ring-emerald-500/20"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold text-slate-900">{user.name}</h1>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {user.memberTier}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">{user.email} • {user.phone}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-2">
              <Coins className="w-6 h-6 text-amber-500 fill-amber-400" />
              <div>
                <span className="block text-sm font-black text-slate-900">{user.coins} FreshCoins</span>
                <span className="block text-[10px] text-slate-400">₹{user.coins} Discount Value</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sidebar Nav Tabs */}
          <div className="lg:col-span-3 bg-white rounded-3xl p-3 border border-slate-200/80 shadow-sm space-y-1">
            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center justify-between p-3 rounded-2xl text-xs font-bold transition-all ${
                activeTab === 'orders' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span className="flex items-center gap-2">
                <Package className="w-4 h-4" /> My Orders ({orders.length})
              </span>
              <ChevronRight className="w-4 h-4 opacity-60" />
            </button>

            <button
              onClick={() => setActiveTab('wishlist')}
              className={`w-full flex items-center justify-between p-3 rounded-2xl text-xs font-bold transition-all ${
                activeTab === 'wishlist' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span className="flex items-center gap-2">
                <Heart className="w-4 h-4" /> Wishlist ({wishlist.length})
              </span>
              <ChevronRight className="w-4 h-4 opacity-60" />
            </button>

            <button
              onClick={() => setActiveTab('addresses')}
              className={`w-full flex items-center justify-between p-3 rounded-2xl text-xs font-bold transition-all ${
                activeTab === 'addresses' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Saved Addresses ({user.savedAddresses.length})
              </span>
              <ChevronRight className="w-4 h-4 opacity-60" />
            </button>
          </div>

          {/* Main Content Pane */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* ORDERS TAB */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                
                {/* Live Order Tracker Banner if any order exists */}
                {trackingOrder && (
                  <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl border border-slate-800 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Truck className="w-5 h-5 text-emerald-400" />
                        <h3 className="text-sm font-bold">Live Order Tracker #{trackingOrder.id}</h3>
                      </div>
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        {trackingOrder.estimatedDelivery}
                      </span>
                    </div>

                    {/* Stepper Steps */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 pt-2">
                      {trackingOrder.trackingSteps.map((step, idx) => (
                        <div
                          key={idx}
                          className={`p-3 rounded-2xl border text-xs ${
                            step.completed 
                              ? 'bg-emerald-950/60 border-emerald-700/80 text-emerald-200' 
                              : 'bg-slate-800/40 border-slate-700 text-slate-500'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 font-bold mb-1">
                            {step.completed ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Clock className="w-3.5 h-3.5" />}
                            <span>{step.title}</span>
                          </div>
                          <p className="text-[10px] text-slate-400 leading-tight">{step.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Orders History List */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
                  <h3 className="text-base font-extrabold text-slate-900">Past Grocery Orders</h3>
                  
                  {orders.map(ord => (
                    <div
                      key={ord.id}
                      onClick={() => setActiveOrderForTracking(ord)}
                      className="p-4 rounded-2xl border border-slate-100 hover:border-emerald-200 bg-slate-50/50 hover:bg-emerald-50/30 transition-all cursor-pointer space-y-3"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <div>
                          <span className="font-extrabold text-slate-900">Order #{ord.id}</span>
                          <span className="text-slate-400 block text-[10px]">{formatDate(ord.date)}</span>
                        </div>
                        <div className="text-right">
                          <span className="font-black text-slate-900 block">{formatCurrency(ord.total)}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            ord.status === 'delivered' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {ord.status.toUpperCase()}
                          </span>
                        </div>
                      </div>

                      {/* Item Avatars */}
                      <div className="flex items-center gap-2 overflow-x-auto py-1">
                        {ord.items.map((it, idx) => (
                          <img
                            key={idx}
                            src={it.product.image}
                            alt=""
                            className="w-10 h-10 rounded-xl object-cover border bg-white"
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* WISHLIST TAB */}
            {activeTab === 'wishlist' && (
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-extrabold text-slate-900">Saved Wishlist Items</h3>
                  {wishlist.length > 0 && (
                    <button
                      onClick={() => {
                        wishlist.forEach(w => addToCart(w.product));
                      }}
                      className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" /> Move All to Cart
                    </button>
                  )}
                </div>

                {wishlist.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {wishlist.map(w => (
                      <ProductCard key={w.product.id} product={w.product} />
                    ))}
                  </div>
                ) : (
                  <div className="py-12 text-center text-xs text-slate-400">
                    No items in your wishlist yet. Click the heart icon on any product to save it here!
                  </div>
                )}
              </div>
            )}

            {/* ADDRESSES TAB */}
            {activeTab === 'addresses' && (
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
                <h3 className="text-base font-extrabold text-slate-900">Your Saved Addresses</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {user.savedAddresses.map((addr, idx) => (
                    <div key={idx} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-1 text-xs">
                      <span className="font-bold text-slate-900 block">{addr.fullName} ({addr.addressType})</span>
                      <p className="text-slate-600">{addr.street}, {addr.city}, {addr.pincode}</p>
                      <span className="text-slate-400 block text-[10px]">Phone: {addr.phone}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
