import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { ShieldCheck, Truck, Clock, RefreshCw, Send, ArrowRight, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCurrentView, showToast } = useStore();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      showToast('Subscribed! 💌', 'You will receive 10% off your next organic order.', 'success');
      setEmail('');
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-24 md:pb-12 border-t border-slate-800">
      
      {/* Top Guarantee Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 rounded-3xl bg-slate-800/60 border border-slate-700/60 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">15-Min Delivery</h4>
              <p className="text-[11px] text-slate-400">Guaranteed hyper-local delivery</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">100% Organic Fresh</h4>
              <p className="text-[11px] text-slate-400">Direct from certified local farms</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Instant Returns</h4>
              <p className="text-[11px] text-slate-400">No questions asked at doorstep</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">24/7 Customer Care</h4>
              <p className="text-[11px] text-slate-400">Dedicated support via WhatsApp & Call</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        
        {/* Brand Info */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-emerald-600 flex items-center justify-center text-white text-xl font-bold">
              🥬
            </div>
            <span className="text-2xl font-black text-white">
              Fresh<span className="text-emerald-500">Mart</span>
            </span>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
            FreshMart is India’s premium organic supermarket delivering farm-harvested produce, cold-pressed juices, artisanal bakery breads, and everyday kitchen essentials right to your doorstep in minutes.
          </p>

          {/* Newsletter Input */}
          <form onSubmit={handleSubscribe} className="space-y-2 pt-2">
            <p className="text-xs font-bold text-white">Subscribe to get ₹100 OFF coupon</p>
            <div className="flex gap-2 max-w-sm">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-xs rounded-xl px-3.5 py-2.5 flex-1 focus:outline-none focus:border-emerald-500 transition-colors"
              />
              <button
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shadow-md shadow-emerald-600/20"
              >
                Join <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm font-bold text-white mb-4">Popular Categories</h4>
          <ul className="space-y-2.5 text-xs text-slate-400">
            <li>
              <button onClick={() => setCurrentView('shop', 'fruits-veg')} className="hover:text-emerald-400 transition-colors">
                Fruits & Vegetables
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentView('shop', 'dairy-eggs')} className="hover:text-emerald-400 transition-colors">
                Organic Dairy & Eggs
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentView('shop', 'bakery')} className="hover:text-emerald-400 transition-colors">
                Fresh Bakery Breads
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentView('shop', 'beverages')} className="hover:text-emerald-400 transition-colors">
                Cold-Pressed Juices
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentView('shop', 'staples')} className="hover:text-emerald-400 transition-colors">
                Organic Grains & Oils
              </button>
            </li>
          </ul>
        </div>

        {/* Quick Links 2 */}
        <div>
          <h4 className="text-sm font-bold text-white mb-4">Customer Care</h4>
          <ul className="space-y-2.5 text-xs text-slate-400">
            <li>
              <button onClick={() => setCurrentView('dashboard')} className="hover:text-emerald-400 transition-colors">
                Track Live Order
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentView('dashboard')} className="hover:text-emerald-400 transition-colors">
                My Saved Addresses
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentView('deals')} className="hover:text-emerald-400 transition-colors">
                Daily Coupons & Offers
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentView('admin')} className="hover:text-emerald-400 transition-colors text-emerald-400 font-semibold">
                Store Admin Portal
              </button>
            </li>
          </ul>
        </div>

        {/* Apps & Security */}
        <div>
          <h4 className="text-sm font-bold text-white mb-4">Download App</h4>
          <p className="text-xs text-slate-400 mb-3">Shop faster with 1-tap checkout on iOS & Android.</p>
          <div className="flex flex-col gap-2">
            <button className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-3 py-2 rounded-xl text-left flex items-center gap-3 transition-colors">
              <span className="text-xl">🍏</span>
              <div>
                <span className="block text-[9px] text-slate-400 uppercase font-semibold">Download on the</span>
                <span className="block text-xs font-bold">App Store</span>
              </div>
            </button>

            <button className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-3 py-2 rounded-xl text-left flex items-center gap-3 transition-colors">
              <span className="text-xl">🤖</span>
              <div>
                <span className="block text-[9px] text-slate-400 uppercase font-semibold">Get it on</span>
                <span className="block text-xs font-bold">Google Play</span>
              </div>
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-16 pt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p>© 2026 FreshMart Supermarket Ltd. Built for speed, freshness, and quality.</p>
        <div className="flex items-center gap-1">
          Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for grocery lovers.
        </div>
      </div>
    </footer>
  );
};
