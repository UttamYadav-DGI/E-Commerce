import React from 'react';
import { RatingStars } from '../ui/RatingStars';
import { Quote, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const reviews = [
  {
    id: 'rev-1',
    name: 'Priya Sundaram',
    location: 'Indiranagar, Bengaluru',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    review: 'FreshMart has completely changed my daily routine! The A2 milk and organic bananas arrived in less than 12 minutes. Produce quality is way better than physical supermarkets.',
    productPurchased: 'A2 Vedic Milk & Organic Bananas'
  },
  {
    id: 'rev-2',
    name: 'Rohan Mehta',
    location: 'Bandra West, Mumbai',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    review: 'The sourdough bread and cold-pressed orange juice were baked and pressed fresh today. Incredible customer support and super crisp packaging.',
    productPurchased: 'Whole Wheat Sourdough'
  },
  {
    id: 'rev-3',
    name: 'Kavita Menon',
    location: 'Cyber City, Gurgaon',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    review: 'I love how detailed the nutritional info and origin tags are. Coupon codes like FRESH20 saved me ₹180 on my first order!',
    productPurchased: 'Organic Hass Avocados'
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-16 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest block mb-1">
            Real Customer Experience
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Loved by 12,000+ Home Chefs
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Here is what our daily shoppers have to say about our 15-minute express delivery & farm-fresh produce.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.1 }}
              className="bg-slate-50 rounded-3xl p-6 border border-slate-100 shadow-sm hover:border-emerald-200 transition-all flex flex-col justify-between relative"
            >
              <Quote className="w-8 h-8 text-emerald-500/10 absolute top-4 right-4" />

              <div className="space-y-3">
                <RatingStars rating={rev.rating} size="sm" />
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  "{rev.review}"
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-200/60 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-emerald-500/20"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1">
                      {rev.name} <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    </h4>
                    <span className="text-[10px] text-slate-400 font-medium">{rev.location}</span>
                  </div>
                </div>

                <span className="text-[9px] bg-white border border-slate-200 px-2 py-0.5 rounded-full font-bold text-slate-600">
                  {rev.productPurchased}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
