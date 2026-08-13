import React, { useEffect, useRef } from 'react';
import { useStore } from '../../context/StoreContext';
import { Search, X, TrendingUp, Sparkles, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { RatingStars } from '../ui/RatingStars';
import { formatCurrency } from '../../utils/formatters';

const popularSearches = ['Organic Bananas', 'A2 Milk', 'Cold Pressed Juice', 'Sourdough Bread', 'Hass Avocado', 'Basmati Rice'];

export const SearchModal: React.FC = () => {
  const { 
    searchOpen, 
    setSearchOpen, 
    searchQuery, 
    setSearchQuery, 
    products, 
    addToCart, 
    setQuickViewProduct,
    setCurrentView 
  } = useStore();

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchOpen, setSearchOpen]);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [searchOpen]);

  if (!searchOpen) return null;

  const filteredProducts = searchQuery.trim()
    ? products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 md:pt-24 px-4 bg-slate-950/60 backdrop-blur-md">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden flex flex-col max-h-[80vh]"
        >
          {/* Header Search Bar */}
          <div className="p-4 border-b border-slate-100 flex items-center gap-3 relative">
            <Search className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search organic fruits, A2 milk, sourdough bread, nuts..."
              className="w-full text-slate-800 text-sm md:text-base font-medium placeholder-slate-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="p-1 rounded-full text-slate-400 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => setSearchOpen(false)}
              className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 text-xs font-bold"
            >
              ESC
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-4 overflow-y-auto flex-1 divide-y divide-slate-100">
            
            {/* Search Query Results */}
            {searchQuery.trim() !== '' ? (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Search Results ({filteredProducts.length})
                  </span>
                </div>

                {filteredProducts.length > 0 ? (
                  <div className="grid grid-cols-1 gap-2">
                    {filteredProducts.map(product => (
                      <div
                        key={product.id}
                        className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-emerald-50/60 border border-transparent hover:border-emerald-100 transition-all group"
                      >
                        <div 
                          onClick={() => {
                            setQuickViewProduct(product);
                            setSearchOpen(false);
                          }}
                          className="flex items-center gap-3 flex-1 cursor-pointer"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-12 h-12 rounded-xl object-cover border border-slate-100 group-hover:scale-105 transition-transform"
                          />
                          <div>
                            <h4 className="text-xs font-bold text-slate-800 group-hover:text-emerald-700">
                              {product.name}
                            </h4>
                            <p className="text-[10px] text-slate-400 font-medium">{product.unit} • {product.brand}</p>
                            <RatingStars rating={product.rating} reviewCount={product.reviewCount} size="sm" />
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <span className="block text-xs font-black text-slate-900">
                              {formatCurrency(product.price)}
                            </span>
                            {product.originalPrice > product.price && (
                              <span className="block text-[10px] text-slate-400 line-through">
                                {formatCurrency(product.originalPrice)}
                              </span>
                            )}
                          </div>

                          <button
                            onClick={() => {
                              addToCart(product);
                            }}
                            className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-transform active:scale-95"
                          >
                            <ShoppingBag className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-12 text-center">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center text-xl mb-2">
                      🔍
                    </div>
                    <p className="text-xs font-bold text-slate-700">No items match "{searchQuery}"</p>
                    <p className="text-[11px] text-slate-400 mt-1">Try checking for spelling or searching for broad terms like "fruit" or "milk".</p>
                  </div>
                )}
              </div>
            ) : (
              /* Popular Searches & Suggestions */
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-600" /> Popular Fresh Searches
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {popularSearches.map(term => (
                      <button
                        key={term}
                        onClick={() => setSearchQuery(term)}
                        className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-xs font-medium text-slate-600 transition-colors flex items-center gap-1.5"
                      >
                        <Sparkles className="w-3 h-3 text-amber-500" /> {term}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Featured Recommendations
                    </span>
                    <button
                      onClick={() => {
                        setCurrentView('shop');
                        setSearchOpen(false);
                      }}
                      className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
                    >
                      Explore Catalog <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {products.slice(0, 4).map(product => (
                      <div
                        key={product.id}
                        onClick={() => {
                          setQuickViewProduct(product);
                          setSearchOpen(false);
                        }}
                        className="p-2.5 rounded-2xl border border-slate-100 hover:border-emerald-200 bg-slate-50/50 hover:bg-emerald-50/40 cursor-pointer transition-all flex items-center gap-2.5"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-10 h-10 rounded-xl object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <h5 className="text-xs font-bold text-slate-800 truncate">{product.name}</h5>
                          <span className="text-[11px] font-black text-emerald-700">{formatCurrency(product.price)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Footer Info */}
          <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
            <span>Press <kbd className="bg-white border px-1 rounded text-slate-600">ESC</kbd> to exit</span>
            <span className="font-medium text-emerald-700">100% Quality & Freshness Guarantee</span>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
