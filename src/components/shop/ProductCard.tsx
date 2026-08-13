import React, { useState } from 'react';
import { Product } from '../../types';
import { useStore } from '../../context/StoreContext';
import { RatingStars } from '../ui/RatingStars';
import { Badge } from '../ui/Badge';
import { formatCurrency } from '../../utils/formatters';
import { Heart, Eye, Plus, Minus, ShoppingBag, Leaf, Flame } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { 
    addToCart, 
    cart, 
    updateQuantity, 
    toggleWishlist, 
    isInWishlist, 
    setQuickViewProduct 
  } = useStore();

  const [selectedWeight, setSelectedWeight] = useState(product.unit);
  const inWishlist = isInWishlist(product.id);

  // Check if item is already in cart
  const cartItem = cart.find(
    item => item.product.id === product.id && item.selectedWeight === selectedWeight
  );

  // Calculate dynamic price based on weight multiplier
  let currentPrice = product.price;
  let originalPrice = product.originalPrice;
  if (product.weightOptions && selectedWeight) {
    const opt = product.weightOptions.find(w => w.label === selectedWeight);
    if (opt) {
      currentPrice = Math.round(product.price * opt.priceMultiplier);
      originalPrice = Math.round(product.originalPrice * opt.priceMultiplier);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-card-hover hover:border-emerald-200/80 transition-all duration-300 flex flex-col justify-between overflow-hidden relative group"
    >
      {/* Top Badges & Wishlist Trigger */}
      <div className="p-3 pb-0 flex items-start justify-between z-10">
        <div className="flex flex-col gap-1.5 items-start">
          {product.discountPercentage > 0 && (
            <Badge variant="discount">
              {product.discountPercentage}% OFF
            </Badge>
          )}

          {product.isOrganic && (
            <Badge variant="organic">
              <Leaf className="w-3 h-3 text-emerald-600" /> Organic
            </Badge>
          )}

          {product.isDealOfDay && (
            <Badge variant="bestseller">
              <Flame className="w-3 h-3 text-orange-500 fill-orange-500" /> Deal
            </Badge>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
          className={`p-2 rounded-full backdrop-blur-md transition-transform duration-200 active:scale-90 ${
            inWishlist 
              ? 'bg-rose-50 text-rose-500 shadow-sm' 
              : 'bg-white/80 text-slate-400 hover:text-rose-500 hover:bg-white border border-slate-100'
          }`}
        >
          <Heart className={`w-4 h-4 ${inWishlist ? 'fill-rose-500' : ''}`} />
        </button>
      </div>

      {/* Image & Quick View Hover */}
      <div 
        className="relative px-4 py-2 cursor-pointer overflow-hidden group/img text-center"
        onClick={() => setQuickViewProduct(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-40 sm:h-44 object-contain mx-auto group-hover/img:scale-105 transition-transform duration-500"
        />

        {/* Quick View Floating Button */}
        <div className="absolute inset-0 bg-slate-900/10 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            className="bg-white/95 text-slate-800 px-3.5 py-2 rounded-2xl text-xs font-bold shadow-lg hover:bg-emerald-600 hover:text-white transition-all flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0"
          >
            <Eye className="w-3.5 h-3.5" /> Quick View
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 pt-1 space-y-2">
        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
          {product.brand}
        </span>

        <h3 
          onClick={() => setQuickViewProduct(product)}
          className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2 hover:text-emerald-700 cursor-pointer transition-colors leading-snug"
        >
          {product.name}
        </h3>

        <RatingStars rating={product.rating} reviewCount={product.reviewCount} size="sm" />

        {/* Weight Selector */}
        {product.weightOptions && product.weightOptions.length > 0 ? (
          <div className="pt-1">
            <select
              value={selectedWeight}
              onChange={(e) => setSelectedWeight(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-700 text-[11px] font-medium rounded-xl px-2 py-1 focus:outline-none focus:border-emerald-500 cursor-pointer"
            >
              {product.weightOptions.map((opt) => (
                <option key={opt.label} value={opt.label}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <p className="text-[11px] text-slate-500 font-medium">{product.unit}</p>
        )}

        {/* Pricing & Add to Cart Section */}
        <div className="pt-2 flex items-center justify-between gap-2 border-t border-slate-100">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-sm sm:text-base font-black text-slate-900">
                {formatCurrency(currentPrice)}
              </span>
              {originalPrice > currentPrice && (
                <span className="text-xs text-slate-400 line-through">
                  {formatCurrency(originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[10px] text-emerald-600 font-bold block">
              In Stock ({product.stockCount} left)
            </span>
          </div>

          {/* Cart Quantity Controller */}
          {cartItem ? (
            <div className="flex items-center bg-emerald-50 border border-emerald-200 rounded-xl p-1 shadow-xs">
              <button
                onClick={() => updateQuantity(product.id, selectedWeight, -1)}
                className="w-6 h-6 rounded-lg bg-white text-emerald-700 font-bold flex items-center justify-center hover:bg-emerald-100 transition-colors"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="px-2.5 text-xs font-bold text-emerald-800">
                {cartItem.quantity}
              </span>
              <button
                onClick={() => updateQuantity(product.id, selectedWeight, 1)}
                className="w-6 h-6 rounded-lg bg-emerald-600 text-white font-bold flex items-center justify-center hover:bg-emerald-700 transition-colors"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => addToCart(product, selectedWeight)}
              aria-label={`Add ${product.name} to cart`}
              className="bg-emerald-600 hover:bg-emerald-700 text-white p-2.5 sm:px-3 sm:py-2 rounded-xl text-xs font-bold transition-all shadow-md shadow-emerald-600/20 flex items-center gap-1.5 active:scale-95"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Add</span>
            </button>
          )}
        </div>

      </div>
    </motion.div>
  );
};
