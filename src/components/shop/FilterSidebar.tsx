import React from 'react';
import { FilterState, CategoryId } from '../../types';
import { categories } from '../../data/mockCategories';
import { RotateCcw, SlidersHorizontal, Leaf, Star, Check } from 'lucide-react';

interface FilterSidebarProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  availableBrands: string[];
  totalResults: number;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  setFilters,
  availableBrands,
  totalResults
}) => {
  const toggleCategory = (catId: CategoryId) => {
    setFilters(prev => {
      const exists = prev.categories.includes(catId);
      const updated = exists 
        ? prev.categories.filter(c => c !== catId)
        : [...prev.categories, catId];
      return { ...prev, categories: updated };
    });
  };

  const toggleBrand = (brand: string) => {
    setFilters(prev => {
      const exists = prev.brands.includes(brand);
      const updated = exists
        ? prev.brands.filter(b => b !== brand)
        : [...prev.brands, brand];
      return { ...prev, brands: updated };
    });
  };

  const handleReset = () => {
    setFilters({
      categories: [],
      priceRange: [0, 1000],
      brands: [],
      minRating: 0,
      onlyOrganic: false,
      onlyInStock: false,
      onlyDiscounted: false,
      sortBy: 'popular'
    });
  };

  return (
    <aside className="bg-white rounded-3xl border border-slate-200/80 p-5 space-y-6 shadow-sm sticky top-24">
      {/* Header & Reset */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
          <h3 className="text-sm font-extrabold text-slate-900">Filters</h3>
          <span className="text-xs font-semibold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full">
            {totalResults} Items
          </span>
        </div>

        <button
          onClick={handleReset}
          className="text-xs font-bold text-slate-400 hover:text-rose-500 transition-colors flex items-center gap-1"
        >
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      {/* Quick Toggles */}
      <div className="space-y-2.5">
        <label className="flex items-center justify-between cursor-pointer p-2 rounded-2xl bg-slate-50 hover:bg-emerald-50/50 transition-colors">
          <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <Leaf className="w-3.5 h-3.5 text-emerald-600" /> Organic Certified Only
          </span>
          <input
            type="checkbox"
            checked={filters.onlyOrganic}
            onChange={(e) => setFilters(prev => ({ ...prev, onlyOrganic: e.target.checked }))}
            className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
          />
        </label>

        <label className="flex items-center justify-between cursor-pointer p-2 rounded-2xl bg-slate-50 hover:bg-emerald-50/50 transition-colors">
          <span className="text-xs font-bold text-slate-700">In Stock Only</span>
          <input
            type="checkbox"
            checked={filters.onlyInStock}
            onChange={(e) => setFilters(prev => ({ ...prev, onlyInStock: e.target.checked }))}
            className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
          />
        </label>

        <label className="flex items-center justify-between cursor-pointer p-2 rounded-2xl bg-slate-50 hover:bg-emerald-50/50 transition-colors">
          <span className="text-xs font-bold text-slate-700">On Sale / Discounted</span>
          <input
            type="checkbox"
            checked={filters.onlyDiscounted}
            onChange={(e) => setFilters(prev => ({ ...prev, onlyDiscounted: e.target.checked }))}
            className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
          />
        </label>
      </div>

      {/* Price Range Slider */}
      <div className="space-y-3 pt-2 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-800">Max Price:</label>
          <span className="text-xs font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg">
            ₹{filters.priceRange[1]}
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="1000"
          step="10"
          value={filters.priceRange[1]}
          onChange={(e) => setFilters(prev => ({ ...prev, priceRange: [0, parseInt(e.target.value)] }))}
          className="w-full accent-emerald-600 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
          <span>₹0</span>
          <span>₹500</span>
          <span>₹1000+</span>
        </div>
      </div>

      {/* Categories Checklist */}
      <div className="space-y-3 pt-2 border-t border-slate-100">
        <label className="text-xs font-bold text-slate-800 block">Categories:</label>
        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
          {categories.map(cat => {
            const isChecked = filters.categories.includes(cat.id);
            return (
              <button
                key={cat.id}
                onClick={() => toggleCategory(cat.id)}
                className={`w-full flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-all text-left ${
                  isChecked ? 'bg-emerald-50 text-emerald-800 font-bold' : 'hover:bg-slate-50 text-slate-600'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span>{cat.icon}</span> {cat.name}
                </span>
                {isChecked && <Check className="w-3.5 h-3.5 text-emerald-600" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Brands Checklist */}
      {availableBrands.length > 0 && (
        <div className="space-y-3 pt-2 border-t border-slate-100">
          <label className="text-xs font-bold text-slate-800 block">Brands:</label>
          <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
            {availableBrands.map(brand => {
              const isChecked = filters.brands.includes(brand);
              return (
                <button
                  key={brand}
                  onClick={() => toggleBrand(brand)}
                  className={`w-full flex items-center justify-between p-2 rounded-xl text-xs transition-all text-left ${
                    isChecked ? 'bg-emerald-50 text-emerald-800 font-bold' : 'hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  <span className="truncate">{brand}</span>
                  {isChecked && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Rating Filter */}
      <div className="space-y-2 pt-2 border-t border-slate-100">
        <label className="text-xs font-bold text-slate-800 block">Minimum Rating:</label>
        <div className="grid grid-cols-3 gap-1.5">
          {[0, 4.0, 4.5].map(ratingVal => (
            <button
              key={ratingVal}
              onClick={() => setFilters(prev => ({ ...prev, minRating: ratingVal }))}
              className={`py-1.5 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-1 ${
                filters.minRating === ratingVal
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                  : 'border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              {ratingVal === 0 ? 'All' : `${ratingVal}+`}
              {ratingVal > 0 && <Star className="w-3 h-3 fill-amber-400 text-amber-400" />}
            </button>
          ))}
        </div>
      </div>

    </aside>
  );
};
