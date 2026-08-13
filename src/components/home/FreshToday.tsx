import React from 'react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../shop/ProductCard';
import { Leaf, ArrowRight, ShieldCheck } from 'lucide-react';

export const FreshToday: React.FC = () => {
  const { products, setCurrentView } = useStore();
  const freshItems = products.filter(p => p.isFreshToday);

  return (
    <section className="py-14 bg-emerald-900 text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-700/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-lime-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest block mb-1 flex items-center gap-1.5">
              <Leaf className="w-4 h-4 text-emerald-400" /> Harvested This Morning
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Farm Fresh Today 🥬
            </h2>
            <p className="text-xs text-emerald-100 mt-1 max-w-lg">
              Sourced directly from local organic farms within 50 km. Delivered to your doorstep within 15 minutes of ordering.
            </p>
          </div>

          <button
            onClick={() => setCurrentView('shop', 'fruits-veg')}
            className="bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-2xl text-xs font-bold transition-all border border-white/20 flex items-center gap-2 self-start md:self-auto"
          >
            Browse Farm Produce <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {freshItems.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  );
};
