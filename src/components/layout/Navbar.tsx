import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { categories } from '../../data/mockCategories';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  User, 
  ChevronDown, 
  Zap, 
  ShieldCheck, 
  LayoutDashboard,
  Sparkles,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const { 
    currentView, 
    setCurrentView, 
    cartTotalCount, 
    wishlist, 
    setCartOpen, 
    setSearchOpen,
    user 
  } = useStore();

  const [isScrolled, setIsScrolled] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-700 text-white text-xs py-2 px-4 font-medium">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-white/20 text-white text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider flex items-center gap-1">
              <Zap className="w-3 h-3 fill-amber-300 text-amber-300" /> Express
            </span>
            <span className="hidden sm:inline">Free 15-Minute Delivery on orders over ₹499!</span>
            <span className="sm:hidden">15-Min Express Delivery Available</span>
          </div>

          <div className="flex items-center gap-4 text-emerald-100">
            <span className="hidden md:flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" /> 100% Organic & Quality Guarantee
            </span>
            <span className="text-emerald-200">|</span>
            <button 
              onClick={() => setCurrentView('deals')} 
              aria-label="View Daily Deals"
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3 text-amber-300" /> Daily Deals
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled ? 'glass-nav shadow-md py-3' : 'bg-white border-b border-slate-100 py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setCurrentView('home')} 
              aria-label="Go to FreshMart Homepage"
              className="flex items-center gap-2 group text-left"
            >
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-green-500 flex items-center justify-center text-white text-xl font-bold shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform">
                🥬
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight text-slate-900 flex items-center gap-1">
                  Fresh<span className="text-emerald-600">Mart</span>
                </span>
                <span className="block text-[10px] text-slate-400 font-semibold tracking-wider uppercase -mt-1">
                  Supermarket & Organic
                </span>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 ml-6">
              <button
                onClick={() => setCurrentView('home')}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
                  currentView === 'home' 
                    ? 'text-emerald-700 bg-emerald-50/80' 
                    : 'text-slate-600 hover:text-emerald-600 hover:bg-slate-50'
                }`}
              >
                Home
              </button>

              <button
                onClick={() => setCurrentView('shop')}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
                  currentView === 'shop' 
                    ? 'text-emerald-700 bg-emerald-50/80' 
                    : 'text-slate-600 hover:text-emerald-600 hover:bg-slate-50'
                }`}
              >
                Shop All
              </button>

              {/* Category Dropdown Menu */}
              <div className="relative" onMouseLeave={() => setCategoriesOpen(false)}>
                <button
                  onMouseEnter={() => setCategoriesOpen(true)}
                  onClick={() => setCategoriesOpen(!categoriesOpen)}
                  className="px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:text-emerald-600 hover:bg-slate-50 transition-colors flex items-center gap-1.5"
                >
                  Categories
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${categoriesOpen ? 'rotate-180 text-emerald-600' : ''}`} />
                </button>

                <AnimatePresence>
                  {categoriesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-1 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-50 grid grid-cols-1 gap-1"
                    >
                      {categories.map(cat => (
                        <button
                          key={cat.id}
                          onClick={() => {
                            setCurrentView('shop', cat.id);
                            setCategoriesOpen(false);
                          }}
                          className="flex items-center gap-3 p-2 rounded-xl hover:bg-emerald-50/80 transition-colors text-left group"
                        >
                          <span className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-white flex items-center justify-center text-base shadow-sm">
                            {cat.icon}
                          </span>
                          <div className="flex-1 min-w-0">
                            <span className="block text-xs font-bold text-slate-800 group-hover:text-emerald-700 truncate">
                              {cat.name}
                            </span>
                            <span className="block text-[10px] text-slate-400">{cat.count} Items</span>
                          </div>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                onClick={() => setCurrentView('deals')}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors flex items-center gap-1.5 ${
                  currentView === 'deals' 
                    ? 'text-emerald-700 bg-emerald-50/80' 
                    : 'text-slate-600 hover:text-emerald-600 hover:bg-slate-50'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                Deals
              </button>
            </nav>
          </div>

          {/* Center Search Input Trigger */}
          <div className="flex-1 max-w-md hidden md:block">
            <button
              onClick={() => setSearchOpen(true)}
              className="w-full bg-slate-100/80 hover:bg-slate-100 text-slate-400 hover:text-slate-600 px-4 py-2.5 rounded-2xl text-xs font-medium border border-slate-200/60 flex items-center justify-between transition-colors shadow-inner"
            >
              <span className="flex items-center gap-2">
                <Search className="w-4 h-4 text-slate-400" />
                Search fresh organic milk, apples, basmati...
              </span>
              <kbd className="bg-white border border-slate-200 text-[10px] text-slate-500 font-mono px-1.5 py-0.5 rounded-md shadow-xs">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            
            {/* Search Button (Mobile) */}
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Open Search"
              className="p-2.5 rounded-xl text-slate-600 hover:text-emerald-600 hover:bg-slate-100 md:hidden transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist Button */}
            <button
              onClick={() => setCurrentView('dashboard')}
              aria-label="View Wishlist"
              className="p-2.5 rounded-xl text-slate-600 hover:text-emerald-600 hover:bg-slate-100 transition-colors relative"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center shadow-xs">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setCartOpen(true)}
              aria-label="Open Cart"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-md shadow-emerald-600/20 flex items-center gap-2 group hover:scale-[1.02]"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                {cartTotalCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 bg-amber-400 text-slate-900 text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-white"
                  >
                    {cartTotalCount}
                  </motion.span>
                )}
              </div>
              <span className="hidden sm:inline">Cart</span>
            </button>

            {/* Profile / Admin Menu */}
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                aria-label="User Account Menu"
                className="p-1.5 rounded-xl hover:bg-slate-100 transition-colors flex items-center gap-2 border border-slate-200/60"
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-7 h-7 rounded-lg object-cover ring-2 ring-emerald-500/20"
                />
                <ChevronDown className="w-3.5 h-3.5 text-slate-500 hidden sm:block" />
              </button>

              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    onMouseLeave={() => setUserMenuOpen(false)}
                    className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-50"
                  >
                    <div className="px-3 py-2 border-b border-slate-100">
                      <p className="text-xs font-bold text-slate-900">{user.name}</p>
                      <p className="text-[10px] text-emerald-600 font-semibold">{user.memberTier}</p>
                    </div>

                    <div className="py-1">
                      <button
                        onClick={() => {
                          setCurrentView('dashboard');
                          setUserMenuOpen(false);
                        }}
                        className="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-xl transition-colors flex items-center gap-2"
                      >
                        <User className="w-4 h-4" /> My Profile & Orders
                      </button>

                      <button
                        onClick={() => {
                          setCurrentView('admin');
                          setUserMenuOpen(false);
                        }}
                        className="w-full px-3 py-2 text-left text-xs font-medium text-emerald-700 bg-emerald-50/60 hover:bg-emerald-100/80 rounded-xl transition-colors flex items-center gap-2 mt-1"
                      >
                        <LayoutDashboard className="w-4 h-4 text-emerald-600" /> Switch to Admin View
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 lg:hidden"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 z-30 overflow-hidden"
          >
            <div className="flex flex-col gap-2">
              <button
                onClick={() => { setCurrentView('home'); setMobileMenuOpen(false); }}
                className="text-left py-2 px-3 rounded-xl font-semibold text-sm hover:bg-emerald-50 text-slate-800"
              >
                Home
              </button>
              <button
                onClick={() => { setCurrentView('shop'); setMobileMenuOpen(false); }}
                className="text-left py-2 px-3 rounded-xl font-semibold text-sm hover:bg-emerald-50 text-slate-800"
              >
                Shop Products
              </button>
              <button
                onClick={() => { setCurrentView('deals'); setMobileMenuOpen(false); }}
                className="text-left py-2 px-3 rounded-xl font-semibold text-sm hover:bg-emerald-50 text-slate-800 flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-amber-500" /> Daily Deals
              </button>
              <button
                onClick={() => { setCurrentView('dashboard'); setMobileMenuOpen(false); }}
                className="text-left py-2 px-3 rounded-xl font-semibold text-sm hover:bg-emerald-50 text-slate-800"
              >
                My Profile & Orders
              </button>
              <button
                onClick={() => { setCurrentView('admin'); setMobileMenuOpen(false); }}
                className="text-left py-2 px-3 rounded-xl font-semibold text-sm bg-emerald-50 text-emerald-700 font-bold"
              >
                Store Admin Portal
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
