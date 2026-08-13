import React from 'react';
import { useStore } from '../../context/StoreContext';
import { ShoppingBag, Sparkles, Zap, ShieldCheck, Clock, ArrowRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export const HeroSection: React.FC = () => {
  const { setCurrentView } = useStore();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/70 via-white to-slate-50 pt-8 pb-16 lg:pt-16 lg:pb-24">
      {/* Background Glow Orbs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-emerald-300/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-lime-300/20 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-xs font-bold shadow-xs"
            >
              <Zap className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
              <span>Hyper-Local 15-Minute Delivery</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping" />
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]"
            >
              Fresh Groceries.<br />
              <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-green-500 bg-clip-text text-transparent">
                Delivered to Your Door.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-slate-600 text-base sm:text-lg max-w-xl leading-relaxed"
            >
              Everything you need for your kitchen, from organic fruits & farm-fresh vegetables to daily dairy, artisanal bread, and kitchen staples.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                onClick={() => setCurrentView('shop')}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-7 py-4 rounded-2xl text-sm font-extrabold transition-all shadow-lg shadow-emerald-600/30 flex items-center gap-2.5 hover:scale-105 active:scale-95 group"
              >
                <ShoppingBag className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                Shop Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setCurrentView('deals')}
                className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 px-7 py-4 rounded-2xl text-sm font-extrabold transition-all shadow-sm flex items-center gap-2 hover:scale-105 active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-amber-500" />
                Explore Deals
              </button>
            </motion.div>

            {/* Social Proof metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-6 border-t border-slate-200/60 flex items-center gap-8 text-xs font-semibold text-slate-600"
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="" className="w-7 h-7 rounded-full border-2 border-white object-cover" />
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" alt="" className="w-7 h-7 rounded-full border-2 border-white object-cover" />
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" alt="" className="w-7 h-7 rounded-full border-2 border-white object-cover" />
                </div>
                <div>
                  <div className="flex items-center text-amber-400">
                    {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-3 h-3 fill-amber-400" />)}
                  </div>
                  <span className="text-[11px] text-slate-500 font-bold">4.9/5 from 12k+ Happy Customers</span>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Right Visual Image & Floating Elements */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Image Container */}
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                <img
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80"
                  alt="Fresh Organic Groceries Basket"
                  className="w-full h-[420px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Floating Badge 1: 15 Mins Delivery */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -left-4 sm:-left-6 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-bold">
                  ⚡
                </div>
                <div>
                  <span className="block text-xs font-black text-slate-900">15 Mins Delivery</span>
                  <span className="block text-[10px] text-emerald-600 font-semibold">Live GPS Tracking</span>
                </div>
              </motion.div>

              {/* Floating Badge 2: Organic Product Tag */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-6 -right-4 sm:-right-6 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-lg">
                  🥬
                </div>
                <div>
                  <span className="block text-xs font-black text-slate-900">100% Organic Farm</span>
                  <span className="block text-[10px] text-slate-400 font-semibold">Zero Chemical Pesticides</span>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
