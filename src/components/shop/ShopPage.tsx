import React, { useState, useMemo } from 'react';
import { useStore } from '../../context/StoreContext';
import { FilterState } from '../../types';
import { FilterSidebar } from './FilterSidebar';
import { ProductCard } from './ProductCard';
import { categories } from '../../data/mockCategories';
import { SlidersHorizontal, Grid3X3, Grid2X2, List, Sparkles, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ShopPage: React.FC = () => {
  const { products, selectedCategory, setSelectedProduct } = useStore();

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [layoutMode, setLayoutMode] = useState<'4col' | '3col'>('4col');

  const [filters, setFilters] = useState<FilterState>({
    categories: selectedCategory ? [selectedCategory] : [],
    priceRange: [0, 1000],
    brands: [],
    minRating: 0,
    onlyOrganic: false,
    onlyInStock: false,
    onlyDiscounted: false,
    sortBy: 'popular'
  });

  // Extract all unique brands dynamically
  const availableBrands = useMemo(() => {
    const brandsSet = new Set<string>();
    products.forEach(p => brandsSet.add(p.brand));
    return Array.from(brandsSet);
  }, [products]);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Category
      if (filters.categories.length > 0 && !filters.categories.includes(product.category)) {
        return false;
      }
      // Price
      if (product.price > filters.priceRange[1]) {
        return false;
      }
      // Brands
      if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) {
        return false;
      }
      // Rating
      if (filters.minRating > 0 && product.rating < filters.minRating) {
        return false;
      }
      // Organic
      if (filters.onlyOrganic && !product.isOrganic) {
        return false;
      }
      // In Stock
      if (filters.onlyInStock && !product.inStock) {
        return false;
      }
      // Discounted
      if (filters.onlyDiscounted && product.discountPercentage <= 0) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price-low') return a.price - b.price;
      if (filters.sortBy === 'price-high') return b.price - a.price;
      if (filters.sortBy === 'rating') return b.rating - a.rating;
      if (filters.sortBy === 'discount') return b.discountPercentage - a.discountPercentage;
      return 0; // default popular
    });
  }, [products, filters]);

  const activeCategoryMeta = categories.find(c => filters.categories.includes(c.id));

  return (
    <div className="py-8 bg-surface-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header Breadcrumb Banner */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-2">
            <span>Home</span>
            <span>/</span>
            <span className="text-emerald-700 font-bold">
              {activeCategoryMeta ? activeCategoryMeta.name : 'All Products'}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                {activeCategoryMeta ? `${activeCategoryMeta.icon} ${activeCategoryMeta.name}` : 'Explore All Supermarket Groceries'}
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                {activeCategoryMeta ? activeCategoryMeta.description : 'Fresh organic fruits, farm vegetables, dairy, artisanal bakery, & kitchen staples.'}
              </p>
            </div>

            {/* Mobile Filter Button */}
            <button
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="lg:hidden bg-emerald-600 text-white px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 self-start shadow-md"
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters ({filteredProducts.length})
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Desktop Filter Sidebar */}
          <div className="hidden lg:block lg:col-span-3">
            <FilterSidebar
              filters={filters}
              setFilters={setFilters}
              availableBrands={availableBrands}
              totalResults={filteredProducts.length}
            />
          </div>

          {/* Main Product Catalog Section */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* Sorting & Layout Switcher Controls Header */}
            <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-4">
              
              <div className="flex items-center gap-2">
                <label className="text-xs font-bold text-slate-600">Sort By:</label>
                <select
                  value={filters.sortBy}
                  onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value as FilterState['sortBy'] }))}
                  className="bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold rounded-xl px-3 py-1.5 focus:outline-none focus:border-emerald-500 cursor-pointer"
                >
                  <option value="popular">Popularity & Bestsellers</option>
                  <option value="price-low">Price: Low → High</option>
                  <option value="price-high">Price: High → Low</option>
                  <option value="rating">Highest Customer Rating</option>
                  <option value="discount">Biggest Discount %</option>
                </select>
              </div>

              {/* View Layout Buttons */}
              <div className="hidden sm:flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                <button
                  onClick={() => setLayoutMode('4col')}
                  className={`p-1.5 rounded-lg transition-colors ${
                    layoutMode === '4col' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setLayoutMode('3col')}
                  className={`p-1.5 rounded-lg transition-colors ${
                    layoutMode === '3col' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Grid2X2 className="w-4 h-4" />
                </button>
              </div>

            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className={`grid gap-4 sm:gap-6 ${
                layoutMode === '4col' 
                  ? 'grid-cols-2 sm:grid-cols-3 xl:grid-cols-4' 
                  : 'grid-cols-2 sm:grid-cols-3'
              }`}>
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-sm space-y-4">
                <div className="w-16 h-16 rounded-3xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center text-3xl">
                  🥦
                </div>
                <h3 className="text-base font-bold text-slate-800">No products match your filters</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Try clearing your filters or increasing the maximum price range to view more organic items.
                </p>
                <button
                  onClick={() => setFilters({
                    categories: [],
                    priceRange: [0, 1000],
                    brands: [],
                    minRating: 0,
                    onlyOrganic: false,
                    onlyInStock: false,
                    onlyDiscounted: false,
                    sortBy: 'popular'
                  })}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-2xl text-xs font-bold transition-all shadow-md flex items-center gap-1.5 mx-auto"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Clear All Filters
                </button>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex justify-start lg:hidden">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="w-full max-w-xs bg-white h-full p-4 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4 border-b pb-2">
                <h3 className="font-bold text-slate-900">Filters</h3>
                <button onClick={() => setMobileFilterOpen(false)} className="text-slate-500 font-bold text-xs">
                  Done
                </button>
              </div>

              <FilterSidebar
                filters={filters}
                setFilters={setFilters}
                availableBrands={availableBrands}
                totalResults={filteredProducts.length}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
