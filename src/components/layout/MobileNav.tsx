import React from 'react';
import { useStore } from '../../context/StoreContext';
import { Home, ShoppingBag, Search, User, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const MobileNav: React.FC = () => {
  const { currentView, setCurrentView, cartTotalCount, setCartOpen, setSearchOpen } = useStore();

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-2 py-1.5 shadow-lg">
      <div className="flex items-center justify-around">
        
        {/* Home */}
        <button
          onClick={() => setCurrentView('home')}
          className={`flex flex-col items-center gap-1 p-1.5 rounded-xl transition-colors ${
            currentView === 'home' ? 'text-emerald-600 font-bold' : 'text-slate-500'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px]">Home</span>
        </button>

        {/* Shop */}
        <button
          onClick={() => setCurrentView('shop')}
          className={`flex flex-col items-center gap-1 p-1.5 rounded-xl transition-colors ${
            currentView === 'shop' ? 'text-emerald-600 font-bold' : 'text-slate-500'
          }`}
        >
          <Sparkles className="w-5 h-5" />
          <span className="text-[10px]">Shop</span>
        </button>

        {/* Search */}
        <button
          onClick={() => setSearchOpen(true)}
          className="flex flex-col items-center gap-1 p-1.5 rounded-xl text-slate-500"
        >
          <Search className="w-5 h-5" />
          <span className="text-[10px]">Search</span>
        </button>

        {/* Cart */}
        <button
          onClick={() => setCartOpen(true)}
          className="flex flex-col items-center gap-1 p-1.5 rounded-xl text-slate-500 relative"
        >
          <ShoppingBag className="w-5 h-5" />
          {cartTotalCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-0 right-2 bg-emerald-600 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-white"
            >
              {cartTotalCount}
            </motion.span>
          )}
          <span className="text-[10px]">Cart</span>
        </button>

        {/* Profile */}
        <button
          onClick={() => setCurrentView('dashboard')}
          className={`flex flex-col items-center gap-1 p-1.5 rounded-xl transition-colors ${
            currentView === 'dashboard' ? 'text-emerald-600 font-bold' : 'text-slate-500'
          }`}
        >
          <User className="w-5 h-5" />
          <span className="text-[10px]">Account</span>
        </button>

      </div>
    </div>
  );
};
