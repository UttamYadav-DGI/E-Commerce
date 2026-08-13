export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (dateString: string): string => {
  const options: Intl.DateTimeFormatOptions = { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  };
  return new Date(dateString).toLocaleDateString('en-IN', options);
};

export interface CouponResult {
  code: string;
  isValid: boolean;
  discountType: 'percentage' | 'flat';
  discountValue: number;
  message: string;
}

export const validateCoupon = (code: string, subtotal: number): CouponResult => {
  const cleanCode = code.trim().toUpperCase();
  
  if (cleanCode === 'FRESH20') {
    const discount = Math.round(subtotal * 0.2);
    return {
      code: 'FRESH20',
      isValid: true,
      discountType: 'percentage',
      discountValue: discount,
      message: '20% Extra Discount Applied!'
    };
  }

  if (cleanCode === 'SUPER50') {
    return {
      code: 'SUPER50',
      isValid: true,
      discountType: 'flat',
      discountValue: 50,
      message: 'Flat ₹50 Coupon Savings Applied!'
    };
  }

  if (cleanCode === 'FIRST100') {
    if (subtotal < 499) {
      return {
        code: 'FIRST100',
        isValid: false,
        discountType: 'flat',
        discountValue: 0,
        message: 'Minimum subtotal of ₹499 required for FIRST100.'
      };
    }
    return {
      code: 'FIRST100',
      isValid: true,
      discountType: 'flat',
      discountValue: 100,
      message: 'Flat ₹100 Welcome Discount Applied!'
    };
  }

  return {
    code: cleanCode,
    isValid: false,
    discountType: 'flat',
    discountValue: 0,
    message: 'Invalid coupon code. Try FRESH20 or SUPER50.'
  };
};
