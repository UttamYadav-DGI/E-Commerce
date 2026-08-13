import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { activeDealsConfig } from '../../data/mockDeals';
import { ProductCard } from '../shop/ProductCard';
import { Flame, Clock, Zap, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const DailyDeals: React.FC = () => {
  const { products, setCurrentView } = useStore();

  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({
    hours: 14,
    minutes: 32,
    seconds: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const dealProducts = products.filter(p => p.isDealOfDay);
  const claimedPercent = Math.round((activeDealsConfig.claimedUnits / activeDealsConfig.totalUnits) * 100);

  return (
    <section className="py-14 bg-gradient-to-b from-amber-500/10 via-amber-500/5 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Deal Header Banner Card */}
        <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden mb-8 border border-slate-800">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
            
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-extrabold border border-amber-500/30">
                <Flame className="w-4 h-4 fill-amber-400" />
                <span>{activeDealsConfig.discountBadge}</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
                {activeDealsConfig.title}
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 max-w-lg leading-relaxed">
                {activeDealsConfig.subtitle}
              </p>

              {/* Progress Bar */}
              <div className="pt-2 max-w-md">
                <div className="flex items-center justify-between text-xs font-bold mb-1">
                  <span className="text-amber-400 flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 fill-amber-400" /> Claimed: {activeDealsConfig.claimedUnits} / {activeDealsConfig.totalUnits}
                  </span>
                  <span className="text-slate-400">{claimedPercent}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden border border-slate-700">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${claimedPercent}%` }}
                    transition={{ duration: 1 }}
                    className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full"
                  />
                </div>
              </div>
            </div>

            {/* Countdown Box */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center">
              <div className="bg-slate-800/90 border border-slate-700/80 p-4 sm:p-5 rounded-2xl text-center space-y-2 backdrop-blur-md shadow-lg w-full max-w-xs">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400" /> Offer Expires In:
                </span>

                <div className="flex items-center justify-center gap-2 text-white">
                  <div className="bg-slate-900 border border-slate-700 px-3 py-2 rounded-xl">
                    <span className="text-xl font-black text-amber-400 font-mono">
                      {String(timeLeft.hours).padStart(2, '0')}
                    </span>
                    <span className="block text-[9px] text-slate-400 uppercase font-semibold">Hours</span>
                  </div>
                  <span className="text-xl font-black text-slate-500">:</span>
                  <div className="bg-slate-900 border border-slate-700 px-3 py-2 rounded-xl">
                    <span className="text-xl font-black text-amber-400 font-mono">
                      {String(timeLeft.minutes).padStart(2, '0')}
                    </span>
                    <span className="block text-[9px] text-slate-400 uppercase font-semibold">Mins</span>
                  </div>
                  <span className="text-xl font-black text-slate-500">:</span>
                  <div className="bg-slate-900 border border-slate-700 px-3 py-2 rounded-xl">
                    <span className="text-xl font-black text-amber-400 font-mono">
                      {String(timeLeft.seconds).padStart(2, '0')}
                    </span>
                    <span className="block text-[9px] text-slate-400 uppercase font-semibold">Secs</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Deal Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {dealProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  );
};
