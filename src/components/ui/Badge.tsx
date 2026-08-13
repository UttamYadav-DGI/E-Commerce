import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'organic' | 'discount' | 'bestseller' | 'fresh' | 'neutral' | 'emerald';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'neutral', className = '' }) => {
  const styles = {
    organic: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    discount: 'bg-amber-500 text-white font-bold shadow-sm',
    bestseller: 'bg-orange-50 text-orange-700 border-orange-200/80',
    fresh: 'bg-lime-50 text-lime-700 border-lime-200/80',
    emerald: 'bg-emerald-600 text-white font-medium',
    neutral: 'bg-slate-100 text-slate-600 border-slate-200',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 text-[10px] sm:text-xs px-2 py-0.5 rounded-full font-semibold border ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
