import React from 'react';
import { useStore } from '../../context/StoreContext';
import { categories } from '../../data/mockCategories';
import { CategoryId } from '../../types';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const CategoryGrid: React.FC = () => {
  const { setCurrentView } = useStore();

  const handleSelectCategory = (catId: CategoryId) => {
    setCurrentView('shop', catId);
  };

  return (
    <section className="py-12 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest block mb-1">
              Top Curated Selections
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Shop by Category
            </h2>
          </div>

          <button
            onClick={() => setCurrentView('shop')}
            className="text-xs font-extrabold text-emerald-600 hover:text-emerald-700 flex items-center gap-1.5 group self-start sm:self-auto"
          >
            Explore All Categories
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 10 Category Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              onClick={() => handleSelectCategory(cat.id)}
              className="bg-slate-50 hover:bg-emerald-50/50 rounded-3xl p-4 border border-slate-100 hover:border-emerald-200/80 cursor-pointer transition-all duration-300 group flex flex-col justify-between hover:shadow-card-hover hover:-translate-y-1 relative overflow-hidden"
            >
              {/* Optional Category Badge */}
              {cat.badge && (
                <span className="absolute top-3 right-3 text-[9px] font-bold px-2 py-0.5 rounded-full bg-white border border-slate-200/60 text-emerald-700 shadow-xs z-10">
                  {cat.badge}
                </span>
              )}

              {/* Category Image Preview */}
              <div className="w-full h-24 sm:h-28 rounded-2xl overflow-hidden mb-3 bg-white relative">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-60" />
                <span className="absolute bottom-2 left-2 text-2xl drop-shadow-md">
                  {cat.icon}
                </span>
              </div>

              {/* Category Meta */}
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {cat.name}
                </h3>
                <span className="text-[11px] font-medium text-slate-400 block mt-0.5">
                  {cat.count}+ Products
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
