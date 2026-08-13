import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { RatingStars } from '../ui/RatingStars';
import { Badge } from '../ui/Badge';
import { formatCurrency } from '../../utils/formatters';
import { X, Heart, ShoppingBag, Truck, ShieldCheck, Leaf, Flame, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const QuickViewModal: React.FC = () => {
  const { 
    quickViewProduct, 
    setQuickViewProduct, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    setCurrentView,
    setCartOpen 
  } = useStore();

  const [selectedWeight, setSelectedWeight] = useState<string>('');
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'details' | 'nutrition' | 'origin'>('details');

  if (!quickViewProduct) return null;

  const currentWeight = selectedWeight || quickViewProduct.unit;
  const currentImg = selectedImage || quickViewProduct.image;
  const inWishlist = isInWishlist(quickViewProduct.id);

  let currentPrice = quickViewProduct.price;
  let originalPrice = quickViewProduct.originalPrice;
  if (quickViewProduct.weightOptions && currentWeight) {
    const opt = quickViewProduct.weightOptions.find(w => w.label === currentWeight);
    if (opt) {
      currentPrice = Math.round(quickViewProduct.price * opt.priceMultiplier);
      originalPrice = Math.round(quickViewProduct.originalPrice * opt.priceMultiplier);
    }
  }

  const handleBuyNow = () => {
    addToCart(quickViewProduct, currentWeight);
    setQuickViewProduct(null);
    setCartOpen(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden relative my-8"
        >
          {/* Close Button */}
          <button
            onClick={() => setQuickViewProduct(null)}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* Left Image Section */}
            <div className="p-6 bg-slate-50 flex flex-col items-center justify-between border-b md:border-b-0 md:border-r border-slate-100">
              <div className="w-full flex items-center justify-between mb-4">
                {quickViewProduct.isOrganic && (
                  <Badge variant="organic">
                    <Leaf className="w-3.5 h-3.5 text-emerald-600" /> Organic Certified
                  </Badge>
                )}
                {quickViewProduct.discountPercentage > 0 && (
                  <Badge variant="discount">
                    {quickViewProduct.discountPercentage}% OFF
                  </Badge>
                )}
              </div>

              <img
                src={currentImg}
                alt={quickViewProduct.name}
                className="w-full h-56 object-contain my-auto hover:scale-105 transition-transform duration-300"
              />

              {/* Thumbnail strip */}
              {quickViewProduct.galleryImages && quickViewProduct.galleryImages.length > 0 && (
                <div className="flex gap-2 mt-4">
                  {[quickViewProduct.image, ...quickViewProduct.galleryImages].map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(img)}
                      className={`w-12 h-12 rounded-xl border p-1 bg-white overflow-hidden transition-all ${
                        currentImg === img ? 'border-emerald-600 ring-2 ring-emerald-500/20' : 'border-slate-200'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover rounded-lg" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Details Section */}
            <div className="p-6 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    {quickViewProduct.brand}
                  </span>
                  <button
                    onClick={() => toggleWishlist(quickViewProduct)}
                    className={`p-2 rounded-full transition-colors ${
                      inWishlist ? 'bg-rose-50 text-rose-500' : 'bg-slate-100 text-slate-400 hover:text-rose-500'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${inWishlist ? 'fill-rose-500' : ''}`} />
                  </button>
                </div>

                <h2 className="text-lg font-extrabold text-slate-900 mt-1">
                  {quickViewProduct.name}
                </h2>

                <div className="mt-2 flex items-center gap-3">
                  <RatingStars rating={quickViewProduct.rating} reviewCount={quickViewProduct.reviewCount} size="md" />
                  <span className="text-xs font-semibold text-emerald-600">
                    🟢 In Stock ({quickViewProduct.stockCount} left)
                  </span>
                </div>

                {/* Price Display */}
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-2xl font-black text-slate-900">
                    {formatCurrency(currentPrice)}
                  </span>
                  {originalPrice > currentPrice && (
                    <span className="text-sm text-slate-400 line-through">
                      {formatCurrency(originalPrice)}
                    </span>
                  )}
                </div>

                {/* Weight Options Selector */}
                {quickViewProduct.weightOptions && quickViewProduct.weightOptions.length > 0 && (
                  <div className="mt-4 space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Select Pack Size:</label>
                    <div className="flex flex-wrap gap-2">
                      {quickViewProduct.weightOptions.map((opt) => (
                        <button
                          key={opt.label}
                          onClick={() => setSelectedWeight(opt.label)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                            currentWeight === opt.label
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-800 ring-2 ring-emerald-500/20'
                              : 'border-slate-200 text-slate-600 hover:border-slate-300'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tabs Details */}
                <div className="mt-4 border-t border-slate-100 pt-3">
                  <div className="flex border-b border-slate-100 gap-4 mb-2 text-xs font-bold text-slate-500">
                    <button
                      onClick={() => setActiveTab('details')}
                      className={`pb-1 ${activeTab === 'details' ? 'text-emerald-600 border-b-2 border-emerald-600' : ''}`}
                    >
                      Description
                    </button>
                    {quickViewProduct.nutrition && (
                      <button
                        onClick={() => setActiveTab('nutrition')}
                        className={`pb-1 ${activeTab === 'nutrition' ? 'text-emerald-600 border-b-2 border-emerald-600' : ''}`}
                      >
                        Nutritional Facts
                      </button>
                    )}
                    {quickViewProduct.origin && (
                      <button
                        onClick={() => setActiveTab('origin')}
                        className={`pb-1 ${activeTab === 'origin' ? 'text-emerald-600 border-b-2 border-emerald-600' : ''}`}
                      >
                        Origin & Storage
                      </button>
                    )}
                  </div>

                  {activeTab === 'details' && (
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {quickViewProduct.description}
                    </p>
                  )}

                  {activeTab === 'nutrition' && quickViewProduct.nutrition && (
                    <div className="grid grid-cols-3 gap-2 text-[11px] bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <div><span className="text-slate-400 block">Calories</span><span className="font-bold text-slate-800">{quickViewProduct.nutrition.calories}</span></div>
                      <div><span className="text-slate-400 block">Protein</span><span className="font-bold text-slate-800">{quickViewProduct.nutrition.protein}</span></div>
                      <div><span className="text-slate-400 block">Carbs</span><span className="font-bold text-slate-800">{quickViewProduct.nutrition.carbs}</span></div>
                    </div>
                  )}

                  {activeTab === 'origin' && (
                    <div className="text-xs text-slate-600 space-y-1">
                      <p><strong>Farm Origin:</strong> {quickViewProduct.origin || 'Certified Local Organic Farm'}</p>
                      <p><strong>Storage:</strong> {quickViewProduct.storageInfo || 'Keep chilled in a cool dry area.'}</p>
                    </div>
                  )}
                </div>

              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      addToCart(quickViewProduct, currentWeight);
                      setQuickViewProduct(null);
                    }}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-2xl text-xs flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition-transform active:scale-95"
                  >
                    <ShoppingBag className="w-4 h-4" /> Add to Cart
                  </button>

                  <button
                    onClick={handleBuyNow}
                    className="bg-slate-950 hover:bg-slate-900 text-white font-bold py-3 rounded-2xl text-xs flex items-center justify-center gap-2 transition-transform active:scale-95"
                  >
                    <Sparkles className="w-4 h-4 text-amber-400" /> Buy Now
                  </button>
                </div>

                <div className="flex items-center justify-around text-[10px] text-slate-500 pt-1">
                  <span className="flex items-center gap-1"><Truck className="w-3 h-3 text-emerald-600" /> 15-Min Express Delivery</span>
                  <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3 text-emerald-600" /> Quality Approved</span>
                </div>
              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
